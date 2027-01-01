import React, { useState } from "react";

const MAX_ROWS = 5000;

const countries = [["IN", "India"], ["US", "United States"], ["GB", "United Kingdom"], ["AE", "United Arab Emirates"]];

const kinds = [
  ["contact", "Direct business contacts", "Mobile numbers. They ring the person."],
  ["landline", "Landline numbers", "They ring a desk or an office."],
  ["unclear", "Cannot tell from the number", "US mobiles and landlines look the same. So do a few Indian numbers."],
  ["company", "Company helplines", "Toll-free and customer care numbers."],
  ["bad", "Not a working format", "Digits are missing, or there are too many."],
];

// Sorts numbers by type inside the visitor's browser. Nothing is sent or stored.
export function countNumbers(parse, text, country) {
  const rows = text.split(/[\n\r,;\t]+/).map((r) => r.trim()).filter((r) => /\d/.test(r));
  const totals = { contact: 0, landline: 0, unclear: 0, company: 0, bad: 0 };
  const seen = new Map();
  rows.slice(0, MAX_ROWS).forEach((row) => {
    const p = parse(row, country);
    const type = p && p.isValid() ? p.getType() : null;
    const kind = !type ? "bad" : type === "MOBILE" ? "contact" : type === "FIXED_LINE" ? "landline" : type === "FIXED_LINE_OR_MOBILE" ? "unclear" : "company";
    totals[kind] += 1;
    const key = p ? p.number : row;
    seen.set(key, (seen.get(key) || 0) + 1);
  });
  const repeated = [...seen.values()].filter((n) => n > 1).reduce((s, n) => s + n, 0);
  return { totals, repeated, rows: Math.min(rows.length, MAX_ROWS), cut: rows.length > MAX_ROWS };
}

export default function NumberTypeCheck() {
  const [text, setText] = useState("");
  const [country, setCountry] = useState("IN");
  const [result, setResult] = useState(null);
  const [message, setMessage] = useState("");

  const check = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      const { default: parse } = await import("libphonenumber-js/max");
      const r = countNumbers(parse, text, country);
      setResult(r.rows ? r : null);
      if (!r.rows) setMessage("Paste at least one phone number first.");
    } catch {
      setMessage("The check could not load. Refresh the page and try again.");
    }
  };

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
      <form onSubmit={check}>
        <label htmlFor="nt-numbers" className="font-medium">Paste the phone number column from your list</label>
        <textarea
          id="nt-numbers"
          rows={9}
          value={text}
          onChange={(e) => { setText(e.target.value); setResult(null); }}
          placeholder="One number on each line"
          autoComplete="off"
          spellCheck={false}
          className="mt-3 w-full rounded-lg border border-line bg-page text-ink px-4 py-3"
        />
        <div className="mt-4 flex flex-col sm:flex-row sm:items-end gap-4">
          <div className="flex-1">
            <label htmlFor="nt-country" className="block text-sm text-soft mb-2">Country, if the numbers have no country code</label>
            <select
              id="nt-country"
              value={country}
              onChange={(e) => { setCountry(e.target.value); setResult(null); }}
              className="w-full rounded-lg border border-line bg-page text-ink px-3 py-3"
            >
              {countries.map(([code, name]) => <option key={code} value={code}>{name}</option>)}
            </select>
          </div>
          <button type="submit" className="px-6 py-3 rounded-lg bg-call hover:bg-call-deep text-white font-medium">Check my list</button>
        </div>
        <p className="mt-4 text-sm text-soft">Your numbers stay in your browser. We do not receive or save them.</p>
        {message && <p role="alert" className="mt-3 font-medium">{message}</p>}
      </form>

      <div aria-live="polite">
        <p className="text-lg font-medium">
          {result ? `We checked ${result.rows.toLocaleString("en-IN")} ${result.rows === 1 ? "number" : "numbers"}` : "What the check will show you"}
        </p>
        <dl className="mt-3 divide-y divide-line border-y border-line">
          {kinds.map(([key, name, what]) => (
            <div key={key} className="flex items-center justify-between gap-6 py-4">
              <div>
                <dt className="font-semibold">{name}</dt>
                <dd className="text-sm text-soft">{what}</dd>
              </div>
              {result && <span className={`text-3xl font-semibold ${key === "contact" ? "text-accent" : ""}`}>{result.totals[key].toLocaleString("en-IN")}</span>}
            </div>
          ))}
        </dl>
        {result && result.repeated > 0 && (
          <p className="mt-4 leading-relaxed">
            <strong>{result.repeated.toLocaleString("en-IN")} rows share a number with another row.</strong> That is often the company's own number, listed again under different names.
          </p>
        )}
        {result && result.cut && <p className="mt-4 text-soft">We checked the first 5,000 rows.</p>}
        {result && <p className="mt-4 text-soft leading-relaxed">This shows what kind of number it is. It cannot show whose number it is, or whether that person still works there.</p>}
      </div>
    </div>
  );
}
