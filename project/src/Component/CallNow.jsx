import React, { useEffect, useState } from "react";

// Hours in minutes from midnight, local time of the person being called.
const places = [
  { name: "India", href: "#india", zone: "Asia/Kolkata", from: 600, to: 1260, rule: "10 am to 9 pm, unless the person has chosen other hours" },
  { name: "US, New York", href: "#us", zone: "America/New_York", from: 480, to: 1260, rule: "8 am to 9 pm, in the person's own time zone" },
  { name: "US, California", href: "#us", zone: "America/Los_Angeles", from: 480, to: 1260, rule: "8 am to 9 pm, in the person's own time zone" },
  { name: "UK", href: "#uk", zone: "Europe/London", from: 540, to: 1050, rule: "9 am to 5:30 pm is our suggestion, not a law" },
  { name: "UAE", href: "#uae", zone: "Asia/Dubai", from: 540, to: 1080, rule: "9 am to 6 pm" },
];

const clock = (m) => `${Math.floor(m / 60) % 12 || 12}${m % 60 ? ":" + String(m % 60).padStart(2, "0") : ""} ${m < 720 ? "am" : "pm"}`;

export function callStatus(place, date) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", { timeZone: place.zone, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" })
      .formatToParts(date).map((x) => [x.type, x.value])
  );
  const now = Number(p.hour) * 60 + Number(p.minute);
  const weekend = p.weekday === "Sat" || p.weekday === "Sun";
  const open = now >= place.from && now < place.to;
  const time = `${p.weekday} ${clock(now)}`;
  if (open && weekend) return { time, open: false, text: "Weekend, wait for Monday" };
  if (open) return { time, open, text: `Yes, until ${clock(place.to)}` };
  return { time, open, text: now < place.from ? `Not yet, from ${clock(place.from)}` : "Closed for today" };
}

// The clock fills in after the page loads, in the visitor's browser.
export default function CallNow() {
  const [now, setNow] = useState(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(t);
  }, []);

  return (
    <ul className="divide-y divide-line border-y border-line">
      {places.map((p) => {
        const s = now && callStatus(p, now);
        return (
          <li key={p.name} className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 py-5 md:grid-cols-[1fr_0.7fr_1.1fr_2fr] md:items-center">
            <a href={p.href} className="text-xl font-semibold underline decoration-line underline-offset-4 hover:text-accent">{p.name}</a>
            <span className="text-lg text-right md:text-left tabular-nums">{s ? s.time : ""}</span>
            <span className={`col-span-2 md:col-span-1 font-semibold ${s && s.open ? "text-ok" : ""}`}>{s ? s.text : ""}</span>
            <span className="col-span-2 md:col-span-1 text-soft">{p.rule}</span>
          </li>
        );
      })}
    </ul>
  );
}
