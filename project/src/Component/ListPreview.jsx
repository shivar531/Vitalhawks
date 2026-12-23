import React, { useState } from "react";
import { Link } from "react-router-dom";

// The homepage example list. Visitors choose who they sell to and the rows
// change to match. Rows describe companies in general terms and every contact
// detail is masked: nothing here is a real person.
const ROLES = {
  "CFOs": ["Chief Financial Officer", "Finance Director", "VP Finance", "Head of Finance", "Chief Financial Officer"],
  "CEOs and founders": ["Chief Executive Officer", "Founder", "Managing Director", "Co-founder", "Chief Executive Officer"],
  "marketing heads": ["Chief Marketing Officer", "Head of Marketing", "VP Marketing", "Marketing Director", "Head of Marketing"],
  "HR heads": ["Chief HR Officer", "HR Director", "VP People", "Head of HR", "HR Director"],
  "IT heads": ["Chief Information Officer", "Chief Technology Officer", "IT Director", "Head of IT", "VP Technology"],
  "sales heads": ["VP Sales", "Sales Director", "Chief Revenue Officer", "Head of Sales", "National Sales Head"],
};

const INDUSTRIES = {
  "manufacturing": ["Auto parts maker", "Packaging manufacturer", "Industrial pumps", "Electrical equipment", "Steel products"],
  "software": ["HR software", "Payments platform", "Logistics software", "Security software", "Billing software"],
  "financial services": ["Consumer lender", "Wealth management", "Insurance broker", "Business lender", "Payments company"],
  "healthcare": ["Hospital group", "Diagnostics chain", "Medical devices", "Clinic network", "Pharma company"],
  "real estate": ["Housing developer", "Office space operator", "Property management", "Warehouse developer", "Construction firm"],
};

const MARKETS = {
  "India": { code: "+91", cities: ["Pune", "Gurugram", "Chennai", "Ahmedabad", "Bengaluru"] },
  "the US": { code: "+1", cities: ["Austin", "Chicago", "Atlanta", "Denver", "Boston"] },
  "the UK": { code: "+44", cities: ["London", "Manchester", "Leeds", "Birmingham", "Bristol"] },
  "the UAE": { code: "+971", cities: ["Dubai", "Abu Dhabi", "Sharjah", "Dubai", "Abu Dhabi"] },
};

const SIZES = ["1,200", "340", "2,600", "510", "880"];

function Choice({ label, value, options, onChange }) {
  return (
    <select
      aria-label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="list-choice"
    >
      {options.map((o) => (
        <option key={o} value={o}>{o}</option>
      ))}
    </select>
  );
}

export default function ListPreview() {
  const [role, setRole] = useState("CFOs");
  const [industry, setIndustry] = useState("manufacturing");
  const [market, setMarket] = useState("India");
  const { code, cities } = MARKETS[market];

  return (
    <div className="rounded-2xl bg-white text-ink border border-line shadow-[0_30px_60px_-30px_rgba(31,17,38,0.45)] overflow-hidden">
      <div className="px-5 sm:px-8 py-6 border-b border-line">
        <p className="text-xl sm:text-2xl font-medium leading-[1.9] sm:leading-[1.8]">
          We sell to <Choice label="Role" value={role} options={Object.keys(ROLES)} onChange={setRole} />{" "}
          in <Choice label="Industry" value={industry} options={Object.keys(INDUSTRIES)} onChange={setIndustry} />{" "}
          across <Choice label="Market" value={market} options={Object.keys(MARKETS)} onChange={setMarket} />
        </p>
      </div>

      <table className="w-full text-left text-[15px]" aria-live="polite">
        <thead className="text-sm text-mute">
          <tr>
            <th className="font-medium pl-5 sm:pl-8 pr-3 py-3">Person</th>
            <th className="font-medium px-3 py-3 hidden md:table-cell">Company</th>
            <th className="font-medium px-3 py-3">Direct mobile</th>
            <th className="font-medium px-3 py-3 hidden lg:table-cell">Work email</th>
            <th className="font-medium pl-3 pr-8 py-3 hidden sm:table-cell">Checked</th>
          </tr>
        </thead>
        <tbody>
          {ROLES[role].map((title, i) => (
            <tr key={i} className="border-t border-line">
              <td className="pl-5 sm:pl-8 pr-3 py-3.5">
                <span className="block font-semibold">{title}</span>
                <span className="block text-sm text-mute">{cities[i]}</span>
              </td>
              <td className="px-3 py-3.5 hidden md:table-cell">
                <span className="block">{INDUSTRIES[industry][i]}</span>
                <span className="block text-sm text-mute">{SIZES[i]} people</span>
              </td>
              <td className="px-3 py-3.5 whitespace-nowrap font-medium">
                {code} <span className="text-mute">••••• •••••</span>
              </td>
              <td className="px-3 py-3.5 hidden lg:table-cell text-mute">•••••@company</td>
              <td className="pl-3 pr-8 py-3.5 hidden sm:table-cell">
                <span className="tick text-ok font-medium">Verified</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="px-5 sm:px-8 py-5 border-t border-line bg-surface flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="text-sm text-soft">
          An example of how your list looks. Yours comes with names, full numbers and emails.
        </p>
        <Link to="/SampleList" className="btn shrink-0">Get 10 leads like these, free</Link>
      </div>
    </div>
  );
}
