import { useState } from "react";

function FAQSection({ title = "Frequently Asked Questions", items }) {
  const [openIndex, setOpenIndex] = useState(false);

  return (
    <section
      aria-labelledby="faq-heading"
      className="w-full bg-[#e8f4f5] px-5 py-14 text-[#04342c] sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-20"
    >
      <div className="mx-auto w-full max-w-[1280px]">
        <h2
          id="faq-heading"
          className="text-center font-['Plus_Jakarta_Sans'] text-[32px] font-extrabold leading-[1.15] text-[#032527] sm:text-[40px] lg:text-[48px] lg:leading-[55px]"
        >
          {title}
        </h2>

        <div className="mt-10 flex flex-col sm:mt-12 lg:mt-[62px]">
          {items.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div key={item.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className={`flex w-full items-center justify-between rounded-t-2xl  gap-5 px-0 py-5 text-left sm:px-7 sm:py-6 lg:h-[80px] lg:px-7 lg:py-2 ${
                    isOpen ? " bg-[#032c31] px-5 text-white sm:px-7" : "text-[#04342c]"
                  }`}
                >
                  <span className="font-['Plus_Jakarta_Sans'] text-[18px] font-bold leading-[28px] sm:text-[20px] lg:text-[24px] lg:leading-[35px]">
                    {item.question}
                  </span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 40 40"
                    className={`h-10 w-10 shrink-0 cursor-pointer transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    } ${isOpen ? "text-[#58e1cf]" : "text-[#087f89]"}`}
                  >
                    <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M14 17l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>

                {isOpen && (
                  <div className="rounded-b-[16px] bg-[#032c31] px-5 pb-6 pt-0 text-[#d1d5db] sm:px-7">
                    <p className="max-w-[1232px] font-['Plus_Jakarta_Sans'] text-[15px] font-medium leading-[1.7] sm:text-[18px]">
                      {item.answer}
                    </p>
                  </div>
                )}

                {index < items.length - 1 && (
                  <div className="h-px w-full bg-[#00C9A74D]" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FAQSection;
