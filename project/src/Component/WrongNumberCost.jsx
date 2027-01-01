import React, { useState } from "react";

const inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN");

const fields = [
  ["contacts", "Contacts your team calls in a month", 50, 20000, 50, ""],
  ["wrong", "Wrong numbers out of every 100", 0, 100, 1, ""],
  ["minutes", "Minutes lost on each wrong number", 1, 15, 1, ""],
  ["hourly", "Cost of one hour of your salesperson (₹)", 50, 5000, 10, ""],
];

// Works only from what the visitor enters. Nothing is sent or stored.
export default function WrongNumberCost() {
  const [v, setV] = useState({ contacts: 1000, wrong: 30, minutes: 3, hourly: 250 });
  const set = (key, min, max) => (e) => {
    const n = Number(e.target.value);
    setV({ ...v, [key]: Number.isFinite(n) ? Math.min(max, Math.max(e.target.type === "range" ? min : 0, n)) : 0 });
  };
  const calls = Math.round((v.contacts * v.wrong) / 100);
  const hours = (calls * v.minutes) / 60;

  return (
    <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16 lg:items-center">
      <div className="space-y-6">
        {fields.map(([key, label, min, max, step]) => (
          <div key={key}>
            <div className="flex items-center justify-between gap-4">
              <label htmlFor={`wn-${key}`} className="font-medium">{label}</label>
              <input
                id={`wn-${key}`}
                type="number"
                inputMode="numeric"
                min={min}
                max={max}
                value={v[key]}
                onChange={set(key, min, max)}
                className="w-28 rounded-lg border border-line bg-page text-ink px-3 py-2 text-right"
              />
            </div>
            <input
              type="range"
              aria-label={label}
              min={min}
              max={max}
              step={step}
              value={v[key]}
              onChange={set(key, min, max)}
              className="mt-3 w-full"
              style={{ accentColor: "rgb(var(--accent))" }}
            />
          </div>
        ))}
      </div>
      <div aria-live="polite" className="border-l-4 border-accent pl-6 sm:pl-8">
        <p className="text-soft">Every month, wrong numbers cost you</p>
        <p className="mt-1 text-5xl sm:text-6xl font-semibold text-accent">{inr(hours * v.hourly)}</p>
        <p className="mt-4 text-lg leading-relaxed">
          {calls.toLocaleString("en-IN")} wasted calls and {Math.round(hours).toLocaleString("en-IN")} hours of selling time.
        </p>
        <p className="mt-2 text-soft">The meetings you did not get are not in this number.</p>
      </div>
    </div>
  );
}
