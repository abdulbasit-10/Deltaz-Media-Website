import dashIcon from "../../assets/solution-dash.svg";
import quotationMark from "../../assets/solution-quotation.svg";
import divider from "../../assets/solution-divider.svg";

function OurSolution() {
  return (
    <section
      id="our-solution"
      aria-labelledby="solution-heading"
      className="bg-solution-background px-5 py-14 text-white sm:px-8 sm:py-16 lg:px-16 lg:py-20 xl:px-20"
    >
      <div className="mx-auto flex w-full max-w-[1262px] flex-col gap-10 sm:gap-12 lg:grid lg:grid-cols-[minmax(0,576fr)_minmax(0,522fr)] lg:items-center lg:gap-[clamp(32px,11.46vw,165px)]">
        <div className="flex flex-col items-start gap-[14px]">
          <div className="flex items-center gap-2 font-['Inter'] text-base font-medium uppercase text-solution-label">
            <img src={divider} alt="" aria-hidden="true" className="block shrink-0" />
            <span>Our Solution</span>
            <img src={divider} alt="" aria-hidden="true" className="block shrink-0" />
          </div>

          <div className="flex w-full flex-col gap-[18px]">
            <h2
              id="solution-heading"
              className="font-solution-heading text-[clamp(2rem,4.1667vw,3.75rem)] font-bold leading-[0.92] tracking-[-0.035em]"
            >
              <span className="block">Make Your Business</span>
              <span className="block text-solution-accent">Impossible to Ignore.</span>
            </h2>

            <div className="flex flex-col gap-2 font-solution-heading text-base font-normal text-solution-muted">
              <p className="leading-[26px]">
                Your business has something valuable to offer.
              </p>
              <p className="leading-[23px]">
                But if the right people can't find you, remember you, or understand why they should
                choose you, that potential stays hidden.
              </p>
            </div>
          </div>
        </div>

        <blockquote className="rounded-[25px] border border-white/10 bg-solution-card p-[18px] shadow-[0_0_20px_#20d4e30d]">
          <div className="flex flex-col items-start justify-center gap-[34px]">
            <div className="flex w-full flex-col items-start gap-6 pl-2 sm:pl-6">
              <img src={quotationMark} alt="" aria-hidden="true" className="block shrink-0" />
              <p className="font-solution-quote text-[clamp(1.25rem,2vw,1.5rem)] leading-[40px] text-solution-quote">
                Because being online isn’t the goal. Being chosen is.
              </p>
            </div>

            <footer className="flex items-center justify-center gap-[10px] p-1 font-solution-heading text-sm font-medium italic tracking-[1.03px] text-solution-quote">
              <img src={dashIcon} alt="" aria-hidden="true" className="block shrink-0" />
              <span>Our philosophy</span>
            </footer>
          </div>
        </blockquote>
      </div>
    </section>
  );
}

export default OurSolution;
