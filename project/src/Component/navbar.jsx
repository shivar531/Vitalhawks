import React, { useEffect, useRef, useState } from "react";
import { FaBars, FaTimes, FaChevronDown } from "react-icons/fa";
import { NavLink, useLocation } from "react-router-dom";
// import logo from "./photos/finalewhite.png";
import logo from "./photos/finalewhite_1.png";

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
    `relative group transition duration-300 ${isActive ? "text-white" : "text-gray-400"}`;
  return (
    <header className="fixed top-3 left-1/2 -translate-x-1/2 z-50 w-[94%] sm:w-[90%] max-w-7xl">
      <div className="flex items-center justify-between px-4 sm:px-6 py-2 rounded-2xl bg-black/70 backdrop-blur-xl border border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.6)]">
        {/* Logo */}
        <NavLink to="/" className="flex items-center m-2" onClick={() => setIsOpen(false)}>
          <img
            src={logo}
            alt="VitalHawks Logo"
            className="h-14 w-auto object-contain opacity-90 hover:opacity-100 transition duration-300"
          />
        </NavLink>
        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-[11px] lg:text-[12px] tracking-[0.15em] uppercase">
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
              className={`relative group inline-flex items-center gap-1.5 uppercase tracking-[0.15em] transition duration-300 ${
                servicesActive || servicesOpen ? "text-white" : "text-gray-400"
              }`}
            >
              <span className="group-hover:text-white transition duration-300">Services</span>
              <FaChevronDown className={`text-[9px] transition-transform duration-300 ${servicesOpen ? "rotate-180" : ""}`} />
              <span className="absolute left-0 -bottom-1 w-0 h-[1px] bg-white/70 transition-all duration-300 group-hover:w-full"></span>
            </button>
            {/* Always in the page so search engines see both links; shown on hover or click */}
            <div
              className={`absolute left-1/2 -translate-x-1/2 top-full pt-4 w-72 transition duration-200 ${
                servicesOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-1"
              }`}
            >
              <div className="rounded-2xl bg-black/90 backdrop-blur-xl border border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.6)] p-2 normal-case tracking-normal">
                {services.map((s) => (
                  <NavLink
                    key={s.path}
                    to={s.path}
                    end
                    onClick={() => setServicesOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-xl px-4 py-3 transition ${isActive ? "bg-white/10" : "hover:bg-white/5"}`
                    }
                  >
                    <span className="block text-sm text-white">{s.name}</span>
                    <span className="block text-xs text-gray-400 mt-0.5">{s.note}</span>
                  </NavLink>
                ))}
              </div>
            </div>
          </div>
          {links.map((item) => (
            <NavLink key={item.name} to={item.path} className={navLinkClass}>
              <span className="group-hover:text-white transition duration-300">{item.name}</span>
              <span className="absolute left-0 -bottom-1 w-0 h-[1px] bg-white/70 transition-all duration-300 group-hover:w-full"></span>
            </NavLink>
          ))}
          <NavLink
            to="/SampleList"
            className="ml-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 text-white text-xs tracking-[0.12em] uppercase hover:opacity-90 transition"
          >
            Get 10 free leads
          </NavLink>
        </nav>
        {/* Mobile Icon */}
        <button
          type="button"
          aria-label="Toggle navigation menu"
          onClick={() => setIsOpen((prev) => !prev)}
          className="md:hidden grid place-items-center w-10 h-10 rounded-xl border border-white/10 bg-white/5 text-white text-lg"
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
        <nav className="rounded-2xl bg-black/90 backdrop-blur-xl border border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.6)] p-3">
          <button
            type="button"
            aria-expanded={mobileServicesOpen}
            onClick={() => setMobileServicesOpen((prev) => !prev)}
            className={`w-full flex items-center justify-between rounded-xl px-4 py-3 text-sm tracking-[0.12em] uppercase transition ${
              servicesActive ? "text-white" : "text-gray-400 hover:bg-white/5 hover:text-white"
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
                  `block rounded-xl ml-3 px-4 py-3 border-l border-white/10 transition ${
                    isActive ? "bg-white/10 text-white" : "text-gray-300 hover:bg-white/5 hover:text-white"
                  }`
                }
              >
                <span className="block text-sm">{s.name}</span>
                <span className="block text-xs text-gray-500 mt-0.5">{s.note}</span>
              </NavLink>
            ))}
          </div>
          {links.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `block rounded-xl px-4 py-3 text-sm tracking-[0.12em] uppercase transition ${
                  isActive ? "bg-white/10 text-white" : "text-gray-400 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
          <NavLink
            to="/SampleList"
            onClick={() => setIsOpen(false)}
            className="block mt-2 rounded-xl px-4 py-3 text-sm tracking-[0.12em] uppercase text-center text-white bg-gradient-to-r from-purple-500 to-indigo-500"
          >
            Get 10 free leads
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
