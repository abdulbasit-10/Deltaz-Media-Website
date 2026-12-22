import strategyBackground from "../../assets/services-strategy-background.png";
import strategyIcon from "../../assets/services-strategy-icon.svg";

function ServicesStrategy() {
  return (
    <section
      aria-labelledby="services-strategy-heading"
      className="relative isolate overflow-hidden border-t border-[#00bfaf33] bg-[#032b2b] px-5 py-14 text-white sm:px-8 sm:py-16 lg:px-20 lg:pb-[90px] lg:pt-[91px]"
      style={{
        backgroundImage:
          "linear-gradient(90deg,rgba(0,191,175,0.04) 2.7778%,rgba(0,191,175,0) 2.7778%),linear-gradient(180deg,rgba(0,191,175,0.04) 2.7778%,rgba(0,191,175,0) 2.7778%),linear-gradient(90deg,#032b2b 0%,#032b2b 100%)",
      }}
    >
      <img
        src={strategyBackground}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-[-2.82%] -z-10 h-[103.33%] w-full max-w-none opacity-50"
      />

      <div className="mx-auto flex w-full max-w-[1280px] items-center">
        <div className="flex w-full flex-col gap-8 rounded-[16px] border border-white/20 bg-[#032c3180] p-6 sm:p-8 xl:h-[358px] xl:flex-row xl:justify-between xl:gap-8 xl:px-[34px] xl:py-12">
          <div className="flex min-w-0 flex-col gap-5 xl:max-w-[711px] xl:flex-[711_1_1%] xl:justify-center">
            <h2
              id="services-strategy-heading"
              className="font-['Plus_Jakarta_Sans'] text-[32px] font-extrabold leading-[1.12] sm:text-[40px] xl:text-[48px] xl:leading-[53px]"
            >
              Not Every Service Is The Right Service.
            </h2>

            <div className="flex flex-col gap-3 font-['Manrope'] text-[14px] leading-[1.6] text-[#d1d5db] sm:text-[15px] xl:gap-[18px] xl:text-[16px] xl:leading-[25px]">
              <p>
                We&apos;re not interested in selling you a package filled with
                things your business doesn&apos;t need. Sometimes, one service
                can solve the problem.
              </p>
              <p>
                Sometimes, growth requires SEO, content, paid acquisition, and
                a better conversion journey working together. Our job is to
                understand the gap first. Then recommend what makes sense.
              </p>
            </div>
          </div>

          <aside className="flex w-full min-w-0 flex-col gap-5 rounded-[16px] border border-[#00bfaf33] bg-[linear-gradient(177.2deg,rgba(12,171,176,0.5)_3.65%,rgba(5,72,74,0.5)_96.81%)] p-5 backdrop-blur-[8px] sm:p-6 xl:h-[295px] xl:max-w-[447px] xl:flex-[447_1_1%] xl:gap-6 xl:p-[25px]">
            <div className="flex items-center gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] border border-[#08e6cf4d] bg-[#08e6cf33]">
                <img src={strategyIcon} alt="" aria-hidden="true" />
              </span>
              <h3 className="font-['Plus_Jakarta_Sans'] text-[19px] font-extrabold leading-[1.3] sm:text-[22px] xl:text-[24px] xl:leading-8">
                Execution That Follows A Strategy
              </h3>
            </div>

            <p className="font-['Manrope'] text-[16px] leading-[1.6] text-[#d1d5db] sm:text-[18px] xl:text-[20px]">
              We connect strategy with purposeful execution, measure what
              matters, and keep improving. Because meaningful growth comes from
              consistent, smarter decisions, not random marketing efforts.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default ServicesStrategy;
