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
              <img
                src="../src/assets/arrow-up-right.svg"
                alt="arrow up right"
                width={16}
              />
            </button>
          </div>
        </div>
      </div>
      <div className="horizontal-line flex justify-between items-center py-[23.5px]">
        <div className="tert-btn cursor-pointer flex flex-row justify-center items-center gap-1.5">
          <button className="icon-design">
            <img src="../src/assets/grid-icon.svg" alt="grid icon" width={16} />
          </button>
          <p className="text-[0.8rem]">QUICK DONATE</p>
        </div>
        <img
          className="company-logos"
          src="../src/assets/gofundme-logo.svg"
          alt="gofundme logo"
          width={125}
        />
        <img
          className="company-logos"
          src="../src/assets/cancerresearchuk-logo.svg"
          alt="cancer research uk logo"
          width={125}
        />
        <img
          className="company-logos"
          src="../src/assets/medtronics-logo.svg"
          alt="medtronics logo"
          width={125}
        />
        <div className="tert-btn cursor-pointer flex flex-row justify-center items-center gap-1.5">
          <p className="text-[0.8rem]">SCROLL DOWN</p>
          <button className="icon-design">
            <img
              src="../src/assets/down-arrow-icon.svg"
              alt="arrow down"
              width={16}
            />
          </button>
        </div>
      </div>
    </section>
  );
}
