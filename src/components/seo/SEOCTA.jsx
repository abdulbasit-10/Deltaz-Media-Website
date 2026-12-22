import { Link } from "react-router-dom";

function SEOCTA() {
  return (
    <section className="bg-white px-5 py-12 font-['Manrope'] sm:px-8 sm:py-16">
      <div className="mx-auto max-w-[704px] rounded-[16px] bg-[linear-gradient(180deg,#0BC5C5_0%,#079EAA_52%,#078C8E_100%)] px-6 py-10 text-center text-white shadow-[0_16px_24px_rgba(4,68,72,0.18)] sm:px-12 sm:py-10">
        <h2 className="font-['Arimo'] text-[clamp(21px,3.3vw,26px)] font-bold leading-[1.18]">
          Your Next Growth Opportunity Could
          <span className="block">Be Closer Than You Think.</span>
        </h2>
        <p className="mx-auto mt-4 max-w-[470px] text-[10px] leading-[1.55] text-white sm:text-[12px]">
          Your next customer may already be looking for what you offer. Let&apos;s identify the search opportunities, technical gaps, and content priorities that can put your business in front of the right people.
        </p>
        <Link to="/contact" className="mt-6 inline-flex min-h-[36px] items-center justify-center gap-1.5 rounded-full bg-white px-5 py-2.5 font-['Inter'] text-[8px] font-bold uppercase tracking-[0.02em] !text-[#092F33] shadow-[0_4px_8px_rgba(0,48,52,0.16)] transition-colors hover:bg-[#EAF8F7] sm:text-[9px]">
          Book an SEO Strategy Consultation <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}

export default SEOCTA;
