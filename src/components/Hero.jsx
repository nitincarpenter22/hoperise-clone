import arrowUpIcon from "../assets/arrow-up-right.svg";
import gridIcon from "../assets/grid-icon.svg";
import goFundMeLogo from "../assets/gofundme-logo.svg";
import cancerReseachUKLogo from "../assets/cancerresearchuk-logo.svg";
import medtronicsLogo from "../assets/medtronics-logo.svg";
import arrowDownIcon from "../assets/down-arrow-icon.svg";

export default function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-content">
        {/* Mobile only: image shown above heading */}
        <div className="hero-img-mobile"></div>

        {/* Exact original h1 structure — image inline on desktop, hidden on mobile via CSS */}
        <h1 className="text-[9rem] leading-38 font-black hero-heading">
          Hope
          <span className="hero-img hero-img-desktop bg-white rounded-full text-[6rem] px-[150px] mx-6 py-[18px]"></span>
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

      {/* Desktop bottom bar — exact original, hidden on mobile */}
      <div className="horizontal-line desktop-bottom-bar flex justify-between items-center py-[23.5px]">
        <div className="tert-btn cursor-pointer flex flex-row justify-center items-center gap-1.5">
          <button className="icon-design">
            <img src={gridIcon} alt="grid icon" width={16} />
          </button>
          <p className="text-[0.8rem]">QUICK DONATE</p>
        </div>
        <img className="company-logos" src={goFundMeLogo} alt="gofundme logo" width={125} />
        <img className="company-logos" src={cancerReseachUKLogo} alt="cancer research uk logo" width={125} />
        <img className="company-logos" src={medtronicsLogo} alt="medtronics logo" width={125} />
        <div className="tert-btn cursor-pointer flex flex-row justify-center items-center gap-1.5">
          <p className="text-[0.8rem]">SCROLL DOWN</p>
          <button className="icon-design">
            <img src={arrowDownIcon} alt="arrow down" width={16} />
          </button>
        </div>
      </div>

      {/* Mobile bottom bar — buttons inline, logos below */}
      <div className="horizontal-line mobile-bottom-bar">
        <div className="mobile-bottom-buttons">
          <div className="tert-btn cursor-pointer flex flex-row justify-center items-center gap-1.5">
            <button className="icon-design mobile-icon">
              <img src={gridIcon} alt="grid icon" width={12} />
            </button>
            <p className="mobile-bar-text">QUICK DONATE</p>
          </div>
          <div className="tert-btn cursor-pointer flex flex-row justify-center items-center gap-1.5">
            <p className="mobile-bar-text">SCROLL DOWN</p>
            <button className="icon-design mobile-icon">
              <img src={arrowDownIcon} alt="arrow down" width={12} />
            </button>
          </div>
        </div>
        <div className="mobile-bottom-logos">
          <img className="company-logos" src={goFundMeLogo} alt="gofundme logo" />
          <img className="company-logos" src={cancerReseachUKLogo} alt="cancer research uk logo" />
          <img className="company-logos" src={medtronicsLogo} alt="medtronics logo" />
        </div>
      </div>
    </section>
  );
}
