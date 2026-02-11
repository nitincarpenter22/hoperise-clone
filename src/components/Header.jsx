import { useState } from "react";
import phoneIcon from "../assets/phone-call-icon.svg";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinksData = [
    "WHO WE ARE",
    "WHAT WE DO",
    "NEWS & EVENTS",
    "GET INVOLVED",
  ];

  const navLinks = navLinksData.map((link) => (
    <li key={link}>
      <a href="#">{link}</a>
    </li>
  ));

  return (
    <header>
      <div className="flex items-center justify-between w-[90%] mx-auto py-7">
        <div className="cursor-pointer font-black">
          HOPE RISE <span className="text-[0.5rem]">clone</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:block">
          <ul className="flex items-center leading-3 gap-10 lg:gap-20 text-[0.75rem]">
            {navLinks}
          </ul>
        </nav>

        {/* Desktop Buttons */}
        <div className="hidden md:flex gap-1.5">
          <button className="icon-design">
            <img src={phoneIcon} alt="phone call icon" width={16} />
          </button>
          <button className="secondary-btn">DONATE</button>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden flex flex-col justify-center items-center gap-[5px] w-10 h-10 z-50"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`hamburger-line ${menuOpen ? "rotate-45 translate-y-[7px]" : ""}`}
          ></span>
          <span
            className={`hamburger-line ${menuOpen ? "opacity-0" : ""}`}
          ></span>
          <span
            className={`hamburger-line ${menuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`}
          ></span>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`mobile-menu-overlay ${menuOpen ? "open" : ""}`}
        onClick={() => setMenuOpen(false)}
      ></div>

      {/* Mobile Menu Drawer */}
      <nav className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <ul className="flex flex-col gap-6 text-[0.85rem] mt-4">
          {navLinks}
        </ul>
        <div className="flex gap-3 mt-8">
          <button className="icon-design">
            <img src={phoneIcon} alt="phone call icon" width={16} />
          </button>
          <button className="secondary-btn">DONATE</button>
        </div>
      </nav>
    </header>
  );
}
