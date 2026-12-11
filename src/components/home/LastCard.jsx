import blackArrowIcon from "../../assets/meteor-icons arrow-up-right (black).png";

function LastCard() {
  return (
    <section
      id="contact"
      className="flex min-h-[616px] w-full items-center justify-center border-b border-[#20d4e3] bg-white px-6 py-12 sm:px-8 sm:py-16 lg:px-[clamp(48px,8.125vw,117px)] lg:py-[100px]"
    >
      <div className="relative flex min-h-[416px] w-full max-w-[1188px] items-center justify-center overflow-hidden rounded-[24px] bg-[linear-gradient(180deg,#08c2c9_0%,#00a4aa_43%,#006d70_100%)] px-6 py-12 shadow-[0_12px_28px_rgba(0,111,118,0.16)] sm:px-10 lg:px-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[130px] top-[-120px] h-[360px] w-[270px] rounded-full bg-[#b9f0f1]/35 blur-[75px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[185px] left-1/2 h-[300px] w-[680px] -translate-x-1/2 rounded-full bg-[#005f66]/40 blur-[90px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[110px] -right-[100px] h-[270px] w-[330px] rounded-full bg-[#86eef0]/20 blur-[80px]"
        />

        <div className="relative z-10 flex w-full max-w-[898px] flex-col items-center gap-6 text-center">
          <div className="flex flex-col items-center gap-3">
            <h2 className="max-w-[700px] font-['Plus_Jakarta_Sans'] text-[clamp(1.5rem,2.22vw,2rem)] font-bold leading-[1.16] tracking-[-0.5px] text-white">
              Your Next Growth Opportunity Could Be Closer Than You Think.
            </h2>
            <p className="font-['Inter'] text-sm font-medium leading-[1.5] text-white sm:text-base">
              You may already have the right product.
            </p>
            <p className="max-w-[720px] font-['Inter'] text-xs font-normal leading-[1.55] text-white/85 sm:text-sm">
              The question is whether your marketing is helping the right
              people find you, trust you, and choose you. Let&apos;s look at
              what&apos;s working, what&apos;s being missed, and where your
              biggest opportunities might be hiding.
            </p>
          </div>

          <a
            href="#contact"
            className="group inline-flex min-h-[56px] items-center justify-center gap-[10px] rounded-full border border-white/60 bg-[#b9f0f1]/55 px-5 font-['Inter'] text-sm font-semibold text-[#07383b] shadow-[0_4px_12px_rgba(0,76,82,0.18)] transition-colors hover:border-white hover:bg-transparent hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white motion-reduce:transition-none sm:px-[22px]"
          >
            <span>Book Your Growth Strategy Call</span>
            <img
              src={blackArrowIcon}
              alt=""
              aria-hidden="true"
              className="block h-4 w-4 shrink-0 object-contain transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
            />
          </a>
        </div>
      </div>
    </section>
  );
}

export default LastCard;
