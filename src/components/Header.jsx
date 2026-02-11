import phoneIcon from "../assets/phone-call-icon.svg";

export default function Header() {
  const navLinksData = [
    "WHO WE ARE",
    "WHAT WE DO",
    "NEWS & EVENTS",
    "GET INVOLVED",
  ];

  const navLinks = navLinksData.map((link) => (
    <li>
      <a href="#">{link}</a>
    </li>
  ));

  return (
    <header>
      <div className="flex items-center justify-between w-[90%] mx-auto py-7">
        <div className="cursor-pointer font-black">
          HOPE RISE <span className="text-[0.5rem]">clone</span>
        </div>
        <nav>
          <ul className="flex items-center leading-3 gap-20 text-[0.75rem]">
            {navLinks}
          </ul>
        </nav>
        <div className="flex gap-1.5">
          <button className="icon-design">
            <img src={phoneIcon} alt="phone call icon" width={16} />
          </button>
          <button className="secondary-btn">DONATE</button>
        </div>
      </div>
    </header>
  );
}
