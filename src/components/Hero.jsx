import arrowUpIcon from "../assets/arrow-up-right.svg";
import gridIcon from "../assets/grid-icon.svg";
import goFundMeLogo from "../assets/gofundme-logo.svg";
import cancerReseachUKLogo from "../assets/cancerresearchuk-logo.svg";
import medtronicsLogo from "../assets/medtronics-logo.svg";
import arrowDownIcon from "../assets/down-arrow-icon.svg";

export default function Hero() {
  return (
    <section>
      <div className="hero-content">
        <h1 className="text-[9rem] leading-38 font-black">
          Hope
          <span className="hero-img bg-white rounded-full text-[6rem] px-[150px] mx-6 py-[18px]"></span>
          Rise <br></br>is Support
        </h1>
        <div className="text-[0.8rem] flex justify-center items-center gap-5">
          <button className="primary-btn">DONATE</button>
          <div className="tert-btn cursor-pointer flex flex-row justify-center items-center gap-1.5">
            <p>I NEED HELP</p>
            <button className="icon-design">
              <img src={arrowUpIcon} alt="arrow up right" width={16} />
            </button>
          </div>
        </div>
      </div>
      <div className="horizontal-line flex justify-between items-center py-[23.5px]">
        <div className="tert-btn cursor-pointer flex flex-row justify-center items-center gap-1.5">
          <button className="icon-design">
            <img src={gridIcon} alt="grid icon" width={16} />
          </button>
          <p className="text-[0.8rem]">QUICK DONATE</p>
        </div>
        <img
          className="company-logos"
          src={goFundMeLogo}
          alt="gofundme logo"
          width={125}
        />
        <img
          className="company-logos"
          src={cancerReseachUKLogo}
          alt="cancer research uk logo"
          width={125}
        />
        <img
          className="company-logos"
          src={medtronicsLogo}
          alt="medtronics logo"
          width={125}
        />
        <div className="tert-btn cursor-pointer flex flex-row justify-center items-center gap-1.5">
          <p className="text-[0.8rem]">SCROLL DOWN</p>
          <button className="icon-design">
            <img src={arrowDownIcon} alt="arrow down" width={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
