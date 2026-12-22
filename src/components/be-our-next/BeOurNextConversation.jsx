// import conversationImage from "../../assets/Unscripted Conversation.png";

// function BeOurNextConversation() {
//   return (
//     <section className="bg-[#032D31] px-5 py-14 font-['Manrope'] text-white sm:px-8 sm:py-16">
//       <div className="mx-auto grid max-w-[840px] items-center gap-7 md:grid-cols-[0.8fr_1.2fr] md:gap-8">
//         <div className="mx-auto w-full max-w-[300px] overflow-hidden rounded-[10px]">
//           <img
//             src={conversationImage}
//             alt="Guest sharing a conversation in a podcast studio"
//             className="aspect-[1.15/1] w-full object-cover"
//           />
//         </div>

//         <div>
//           <span className="inline-flex rounded-full bg-[#17494C] px-3 py-1 font-['Inter'] text-[8px] font-bold uppercase tracking-[0.08em] text-[#00C5B5]">
//             Authentic Dialogues
//           </span>
//           <h2 className="mt-4 font-['Arimo'] text-[clamp(21px,3vw,27px)] font-bold leading-[1.12]">
//             Come With an Opinion And Leave With a Conversation Worth Sharing.
//           </h2>
//           <h3 className="mt-4 font-['Arimo'] text-[12px] font-bold leading-[1.4] text-[#00D0BE] sm:text-[13px]">
//             Because the Best Business Conversations Aren&apos;t Scripted
//           </h3>
//           <p className="mt-4 text-[10px] leading-[1.6] text-[#B4CDCE] sm:text-[11px]">
//             We&apos;re interested in the conversations that reveal something real. The decisions behind the growth. The failures behind the lessons. The thinking behind the strategy. The person behind the title.
//           </p>
//           <p className="mt-4 text-[10px] leading-[1.6] text-[#B4CDCE] sm:text-[11px]">
//             We talk about entrepreneurship, leadership, business, personal branding, marketing, innovation, building in the UAE, entering new markets, overcoming setbacks, and the experiences that shape the people building today&apos;s businesses.
//           </p>
//           <p className="mt-4 font-['Arimo'] text-[10px] font-bold leading-[1.5] text-[#00D0BE] sm:text-[11px]">
//             Come with your expertise. Bring your stories. We&apos;ll take care of the conversation.
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// }

// export default BeOurNextConversation;



import conversationImage from "../../assets/beournext.png";

const topics = [
  "The decisions behind the growth.",
  "The failures behind the lessons.",
  "The thinking behind the strategy.",
  "The person behind the title.",
];

const highlights = [
  "Come with your expertise.",
  "Bring your stories.",
  "We'll take care of the conversation.",
];

function BeOurNextConversation() {
  return (
    <section className="bg-[#032D31] px-5 py-14 font-['Manrope'] text-white md:px-12 md:py-20 xl:px-[112px]">
      {/* Section container: 1216px content width, 14px gap between heading block and content */}
      <div className="mx-auto flex w-full max-w-[1216px] flex-col gap-10 md:gap-[38px]">
        {/* Heading block */}
        <div className="mx-auto flex max-w-[760px] flex-col items-center gap-[14px] text-center">
          <h2 className="font-['Arimo'] text-[clamp(26px,3.2vw,36px)] font-bold leading-[1.2]">
            Come With an Opinion And Leave With a Conversation Worth Sharing.
          </h2>
          <h3 className="font-['Arimo'] text-[clamp(15px,1.5vw,20px)] font-bold leading-[1.4] text-[#00D0BE]">
            Because the Best Business Conversations Aren&apos;t Scripted
          </h3>
        </div>

        {/* Content: image (465 x 388) + text (713 wide), 38px gap */}
        <div className="flex flex-col items-center gap-8 md:flex-row md:items-center md:gap-[38px]">
          <div className="w-full shrink-0 overflow-hidden rounded-xl md:h-[388px] md:w-[465px]">
            <img
              src={conversationImage}
              alt="Guest sharing a conversation in a podcast studio"
              className="aspect-[465/388] h-full w-full object-cover"
            />
          </div>

          <div className="flex w-full flex-col gap-7 md:max-w-[713px]">
            <div className="flex flex-col gap-3">
              <p className="text-[15px] leading-[1.6] text-[#B4CDCE] md:text-[16px">
                We&apos;re interested in the conversations that reveal something real.
              </p>
              <ul className="flex list-disc flex-col gap-1.5 pl-6 text-[15px]  leading-[1.5] text-white marker:text-white md:text-base">
                {topics.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <p className="text-[15px] leading-[1.6] text-[#B4CDCE] md:text-base">
              We talk about entrepreneurship, leadership, business, personal
              branding, marketing, innovation, building in the UAE, entering new
              markets, overcoming setbacks, and the experiences that shape the
              people building today&apos;s businesses.
            </p>

            <div className="rounded-xl border border-[#0E5A5B] bg-[#04403F] px-6 py-5">
              <ul className="flex list-disc flex-col gap-1.5 pl-5 font-['Arimo'] text-[15px]  leading-[1.5] text-[#00D0BE] marker:text-[#00D0BE] md:text-[16px]">
                {highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BeOurNextConversation;