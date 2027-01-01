import React, { useEffect, useRef, useState } from "react";
import { FaBars, FaTimes, FaChevronDown } from "react-icons/fa";
import { NavLink, useLocation } from "react-router-dom";
// import logo from "./photos/finalewhite.png";
import logo from "./photos/finalewhite_1.webp";

// "Services" opens a choice between the services. Route strings must
// match seo-pages.mjs and App.jsx exactly.
const services = [
  { name: "Database", note: "Verified decision-maker contact data", path: "/" },
  { name: "Lead generation", note: "We book meetings with your sales team", path: "/lead-generation" },
  { name: "CRM & ABM creatives", note: "Campaign images for email, WhatsApp & ABM", path: "/creative-services" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const servicesRef = useRef(null);
  const { pathname } = useLocation();
  const links = [
    { name: "Clients", path: "/testimonials" },
    { name: "Industry", path: "/Industries" },
    { name: "Pricing", path: "/Pricing" },
    { name: "Contact", path: "/Contact" },
  ];
  const servicesActive = services.some((s) => s.path === pathname);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  // Close menus when the page changes.
  useEffect(() => {
    setServicesOpen(false);
    setIsOpen(false);
  }, [pathname]);

  // Close the Services choice on an outside click or Escape.
  useEffect(() => {
    if (!servicesOpen) return undefined;
    const onClick = (e) => {
      if (servicesRef.current && !servicesRef.current.contains(e.target)) setServicesOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setServicesOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [servicesOpen]);

  const navLinkClass = ({ isActive }) =>
    `relative group transition duration-300 ${isActive ? "text-ink" : "text-soft"}`;
  return (
    <header className="on-plum fixed inset-x-0 top-0 z-50 bg-plum border-b border-line">
      <div className="wrap flex h-[72px] items-center justify-between">
        {/* Logo */}
        <NavLink to="/" className="flex items-center" onClick={() => setIsOpen(false)}>
          <img
            src={logo}
            alt="VitalHawks Logo"
            className="h-11 w-auto object-contain opacity-90 hover:opacity-100 transition duration-300"
          />
        </NavLink>
        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-base ">
          {/* Services: choice between Database and CRM & ABM creatives */}
          <div
            ref={servicesRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              aria-haspopup="true"
              aria-expanded={servicesOpen}
              onClick={() => setServicesOpen(true)}
              className={`relative group inline-flex items-center gap-1.5 transition duration-300 ${
                servicesActive || servicesOpen ? "text-ink" : "text-soft"
              }`}
            >
              <span className="group-hover:text-ink transition duration-300">Services</span>
              <FaChevronDown className={`text-[9px] transition-transform duration-300 ${servicesOpen ? "rotate-180" : ""}`} />
              <span className="absolute left-0 -bottom-1 w-0 h-[1px] bg-ink transition-all duration-300 group-hover:w-full"></span>
            </button>
            {/* Always in the page so search engines see both links; shown on hover or click */}
            <div
              className={`absolute left-1/2 -translate-x-1/2 top-full pt-4 w-72 transition duration-200 ${
                servicesOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-1"
              }`}
            >
              <div className="rounded-2xl bg-plum border border-line p-2 normal-case tracking-normal">
                {services.map((s) => (
                  <NavLink
                    key={s.path}
                    to={s.path}
                    end
                    onClick={() => setServicesOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-xl px-4 py-3 transition ${isActive ? "bg-surface" : "hover:bg-surface"}`
                    }
                  >
                    <span className="block text-sm text-ink">{s.name}</span>
                    <span className="block text-xs text-soft mt-0.5">{s.note}</span>
                  </NavLink>
                ))}
              </div>
            </div>
          </div>
          {links.map((item) => (
            <NavLink key={item.name} to={item.path} className={navLinkClass}>
              <span className="group-hover:text-ink transition duration-300">{item.name}</span>
              <span className="absolute left-0 -bottom-1 w-0 h-[1px] bg-ink transition-all duration-300 group-hover:w-full"></span>
            </NavLink>
          ))}
          <NavLink
            to="/SampleList"
            className="ml-2 inline-flex items-center h-11 px-5 rounded-lg bg-call hover:bg-call-deep text-white text-base font-semibold transition-colors"
          >
            Get 10 free leads
          </NavLink>
        </nav>
        {/* Mobile Icon */}
        <button
          type="button"
          aria-label="Toggle navigation menu"
          onClick={() => setIsOpen((prev) => !prev)}
          className="md:hidden grid place-items-center w-10 h-10 rounded-xl border border-line bg-surface text-ink text-lg"
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>
      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-[36rem] opacity-100 mt-3" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="rounded-2xl bg-plum border border-line p-3">
          <button
            type="button"
            aria-expanded={mobileServicesOpen}
            onClick={() => setMobileServicesOpen((prev) => !prev)}
            className={`w-full flex items-center justify-between rounded-xl px-4 py-3 text-sm transition ${
              servicesActive ? "text-ink" : "text-soft hover:bg-surface hover:text-ink"
            }`}
          >
            Services
            <FaChevronDown className={`text-xs transition-transform duration-300 ${mobileServicesOpen ? "rotate-180" : ""}`} />
          </button>
          <div className={mobileServicesOpen ? "block" : "hidden"}>
            {services.map((s) => (
              <NavLink
                key={s.path}
                to={s.path}
                end
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block rounded-xl ml-3 px-4 py-3 border-l border-line transition ${
                    isActive ? "bg-surface text-ink" : "text-soft hover:bg-surface hover:text-ink"
                  }`
                }
              >
                <span className="block text-sm">{s.name}</span>
                <span className="block text-xs text-mute mt-0.5">{s.note}</span>
              </NavLink>
            ))}
          </div>
          {links.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `block rounded-xl px-4 py-3 text-sm transition ${
                  isActive ? "bg-surface text-ink" : "text-soft hover:bg-surface hover:text-ink"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
          <NavLink
            to="/SampleList"
            onClick={() => setIsOpen(false)}
            className="block mt-2 rounded-xl px-4 py-3 text-sm text-center text-white bg-call hover:bg-call-deep"
          >
            Get 10 free leads
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
