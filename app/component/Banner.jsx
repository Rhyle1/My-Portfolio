export default function Banner({
  wolfSrc = "", // optional: path to a wolf image, e.g. "/wolf.png"
}) {
  return (
    <section className="banner min-h-[640px]">
      {/* Background textures */}
      <div
        aria-hidden="true"
        className="halftone-wolf pointer-events-none absolute inset-y-0 left-0 w-full sm:w-[65%] lg:w-[55%]"
      />
      {wolfSrc && (
        <img
          src={wolfSrc}
          alt=""
          className="pointer-events-none absolute bottom-0 left-0 hidden h-[85%] object-contain opacity-30 mix-blend-screen lg:block"
        />
      )}
      <div
        aria-hidden="true"
        className="halftone-wave pointer-events-none absolute bottom-0 right-0 h-[45%] w-full sm:h-[65%] sm:w-[80%] lg:h-[75%] lg:w-[65%]"
      />

      {/* Hero: top padding = menu height */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-5 pb-6 pt-20 text-center sm:px-8 sm:pt-24">
        <h1 className="hero-title max-w-[13ch] lg:max-w-[12ch]">
          Hi, I’m <span className="text-electric">Rhyle</span>. I build websites and apps
        </h1>

        <p className="hero-text mt-[3.5vh] max-w-[34ch] sm:max-w-[560px] md:max-w-[680px] lg:max-w-[820px]">
          I’m a student who loves turning ideas into websites and apps. I build
          with modern tech stacks, learn something new on every project, and
          care about clean design that works well on every screen.
        </p>

        <a href="/work" className="btn-dark mt-[4vh] !px-6 !py-4 sm:!px-7 sm:!py-5">
          Our Work
        </a>

        <svg
          className="mt-[3vh] h-5 w-auto text-cream"
          width="14"
          height="26"
          viewBox="0 0 14 26"
          fill="none"
          aria-hidden="true"
        >
          <path className="scroll-chevron" d="M2 3l5 4 5-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path className="scroll-chevron" d="M2 11l5 4 5-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path className="scroll-chevron" d="M2 19l5 4 5-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </section>
  );
}