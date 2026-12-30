import cyanFill from "../../assets/how-step-cyan-fill.svg";
import cyanOutline from "../../assets/how-step-cyan-outline.svg";
import tealFill from "../../assets/how-step-teal-fill.svg";
import tealOutline from "../../assets/how-step-teal-outline.svg";

function StepBadge({ number, color = "cyan" }) {
  const isCyan = color === "cyan";

  return (
    <div className="relative flex h-[111px] w-[114px] shrink-0 items-center justify-center max-lg:origin-top max-lg:scale-[0.78] max-lg:-mb-[24px]">
      <img
        src={isCyan ? cyanFill : tealFill}
        alt=""
        aria-hidden="true"
        className="absolute left-[6.47px] top-[6.48px] block max-w-none"
      />
      <img
        src={isCyan ? cyanOutline : tealOutline}
        alt=""
        aria-hidden="true"
        className="absolute left-0 top-0 block max-w-none"
      />
      <span
        className={`relative z-10 font-['Be_Vietnam_Pro'] text-[clamp(1.5rem,2.4vw,2.16rem)] font-medium leading-none tracking-[-0.04em] ${
          isCyan ? "text-process-heading" : "text-white"
        }`}
      >
        {number}
      </span>
    </div>
  );
}

export default StepBadge;