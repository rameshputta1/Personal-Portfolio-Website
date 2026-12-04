"use client";

import { Link as ScrollLink } from "react-scroll";

const Footer = () => (
  <footer className="border-t border-white/5 bg-[#050505]">
    <div className="container mx-auto px-4 py-12 lg:px-8">
      <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-red-500">
            Ramesh Putta
          </p>
          <p className="max-w-md text-sm leading-6 text-slate-500">
            Computer Science Student | Building Full-Stack Web Applications
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-400">
          {[
            ["About", "about"],
            ["Projects", "projects"],
            ["Capabilities", "capabilities"],
            ["Skills", "skills"],
            ["Education", "education"],
            ["Contact", "contact"],
          ].map(([label, to]) => (
            <ScrollLink
              key={to}
              to={to}
              smooth
              duration={500}
              className="cursor-pointer hover:text-white"
            >
              {label}
            </ScrollLink>
          ))}
        </nav>
      </div>
      <div className="mt-10 border-t border-white/5 pt-6 text-xs text-slate-600">
        © {new Date().getFullYear()} Ramesh Putta
      </div>
    </div>
  </footer>
);

export default Footer;
