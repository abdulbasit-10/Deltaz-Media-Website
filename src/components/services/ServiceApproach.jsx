// import contentApproachImage from "../../assets/content-approach-image.jpg";

// function ContentApproach() {
//   return (
//     <section
//       id="content-approach"
//       aria-labelledby="content-approach-heading"
//       className="relative isolate overflow-hidden bg-[#e8f4f5] px-5 py-12 font-['Plus_Jakarta_Sans'] text-[#032527] sm:px-8 sm:py-14 lg:px-12 lg:py-[clamp(64px,5.43vw,80px)] xl:px-20"
//     >
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute right-[-71px] top-[-27px] -z-10 h-[206px] w-[254px] rounded-full bg-[#00c9a70d] blur-[20px]"
//       />
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute bottom-[-80px] left-[-120px] -z-10 h-[250px] w-[277px] rounded-full bg-[#00c9a712] blur-[20px]"
//       />
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute right-[-80px] top-[-23px] -z-10 hidden h-[257px] w-[256px] border-[10px] border-[#0b8590] sm:block"
//       />

//       <div className="mx-auto flex w-full max-w-[1314px] flex-col gap-8 lg:flex-row lg:items-start lg:gap-[4.72%]">
//         <div className="flex min-w-0 flex-1 flex-col items-start gap-6 sm:gap-7">
//           <div className="flex flex-col items-start gap-[14px]">
//             <span
//               aria-hidden="true"
//               className="h-[5px] w-[56px] rounded-[3px] bg-[#0b8590]"
//             />
//             <h2
//               id="content-approach-heading"
//               className="max-w-[807px] font-['Plus_Jakarta_Sans'] text-[32px] font-extrabold leading-[1.14] tracking-[-0.035em] sm:text-[40px] xl:text-[48px] xl:leading-[55px]"
//             >
//               A More <span className="text-[#0ea4af]">Focused Approach</span>
//               <br className="hidden sm:block" /> to Content Marketing
//             </h2>
//           </div>

//           <div className="flex w-full flex-col gap-5">
//             <div className="flex flex-col gap-[14px] text-[14px] font-medium leading-[1.625] text-[#475569] sm:text-[15px] xl:text-[16px]">
//               <p>
//                 Effective content starts with an understanding of the business,
//                 its audience, and the purpose behind each piece of
//                 communication.
//               </p>
//               <p>
//                 We develop content strategies based on audience research,
//                 search behaviour, competitor insights, and business priorities.
//                 This helps establish consistent messaging and ensures content
//                 supports wider digital marketing efforts.
//               </p>
//             </div>

//             <div
//               aria-hidden="true"
//               className="h-px w-full bg-[#00c9a733]"
//             />

//             <div className="flex min-h-[84px] items-center bg-[#032c31] p-5 text-[16px] leading-[1.5] text-white sm:text-[17px] xl:text-[18px] xl:leading-[27px]">
//               <p>
//                 Our focus is on creating useful, relevant content rather than
//                 increasing publishing volume without a clear objective.
//               </p>
//             </div>
//           </div>
//         </div>

//         <div className="relative mx-auto aspect-[445/442] w-full max-w-[445px] shrink-0 overflow-hidden border-2 border-[#0b85904d] lg:mx-0 lg:w-[33.87%] lg:flex-none">
//           <img
//             src={contentApproachImage}
//             alt="Content strategists reviewing marketing performance charts"
//             width="1600"
//             height="1066"
//             className="absolute left-[-29.93%] top-0 h-full w-[149.08%] max-w-none object-cover"
//           />
//         </div>
//       </div>
//     </section>
//   );
// }

// export default ContentApproach;



const imageShapes = {
  // current look
  rect: {
    wrapper: "",
    image: "aspect-[445/442] border-2 border-[#0b85904d]",
    outline: null,
  },
  // arched image with an offset outline behind it
  arch: {
    wrapper: "pb-[22px] pr-[22px]",
    image: "aspect-[377/345] rounded-t-[172px] rounded-b-[24px]",
    outline:
      "left-[18px] top-[18px] h-[calc(100%+4px)] w-[calc(100%+4px)] rounded-t-[162px] rounded-b-[24px] border-2 border-[#0b8590] opacity-40",
  },
};

function ServiceApproach({
  id,
  heading,
  lead,               // optional bold intro paragraph (string)
  paragraphs = [],
  highlight,
  image,
  imageAlt = "",
  imageClassName = "h-full w-full object-cover",
  imageShape = "rect",   // "rect" | "arch"
  imageOverlay,          // optional JSX over the image
  className = "",
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`relative isolate overflow-hidden bg-[#e8f4f5] px-5 py-12 font-['Plus_Jakarta_Sans'] text-[#032527] sm:px-8 sm:py-14 lg:px-12 lg:py-[clamp(64px,5.43vw,80px)] xl:px-20 ${className}`}
    >
      {/* Decorative shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-71px] top-[-27px] -z-10 h-[206px] w-[254px] rounded-full bg-[#00c9a70d] blur-[20px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-80px] left-[-120px] -z-10 h-[250px] w-[277px] rounded-full bg-[#00c9a712] blur-[20px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-80px] top-[-23px] -z-10 hidden h-[257px] w-[256px] border-[10px] border-[#0b8590] sm:block"
      />

      <div className="mx-auto flex w-full max-w-[1314px] flex-col gap-8 lg:flex-row lg:items-start lg:gap-[4.72%]">
        {/* Left: content */}
        <div className="flex min-w-0 flex-1 flex-col items-start gap-6 sm:gap-7">
          <div className="flex flex-col items-start gap-[14px]">
            <span
              aria-hidden="true"
              className="h-[5px] w-[56px] rounded-[3px] bg-[#0b8590]"
            />
            <h2
              id={`${id}-heading`}
              className="max-w-[807px] font-['Plus_Jakarta_Sans'] text-[32px] font-extrabold leading-[1.14] tracking-[-0.035em] sm:text-[40px] xl:text-[48px] xl:leading-[55px]"
            >
              {heading}
            </h2>
          </div>

          <div className="flex w-full flex-col gap-5">
            {lead && (
              <p className="text-[15px] font-bold leading-[1.6] text-[#475569] sm:text-[16px] xl:text-[18px]">
                {lead}
              </p>
            )}

            {lead && paragraphs.length > 0 && (
              <div aria-hidden="true" className="h-px w-full bg-[#00c9a733]" />
            )}

            {paragraphs.length > 0 && (
              <div className="flex flex-col gap-[14px] text-[14px] font-medium leading-[1.625] text-[#475569] sm:text-[15px] xl:text-[16px]">
                {paragraphs.map((text, index) => (
                  <p key={index}>{text}</p>
                ))}
              </div>
            )}

            {highlight && (
              <>
                <div aria-hidden="true" className="h-px w-full bg-[#00c9a733]" />
                <div className="flex min-h-[84px] items-center bg-[#032c31] p-5 text-[16px] leading-[1.5] text-white sm:text-[17px] xl:text-[18px] xl:leading-[27px]">
                  <p>{highlight}</p>
                </div>
              </>
            )}
          </div>
        </div>

  
       {/* Right: image */}
<div className="relative mx-auto w-full max-w-[445px] shrink-0 lg:mx-0 lg:w-[33.87%] lg:flex-none">
  <div className={`relative ${imageShapes[imageShape].wrapper}`}>
    {imageShapes[imageShape].outline && (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute ${imageShapes[imageShape].outline}`}
      />
    )}

    <div className={`relative overflow-hidden ${imageShapes[imageShape].image}`}>
      <img
        src={image}
        alt={imageAlt}
        loading="lazy"
        className={`absolute ${imageClassName}`}
      />
    </div>

    {imageOverlay}
  </div>
</div>
      </div>
    </section>
  );
}

export default ServiceApproach;