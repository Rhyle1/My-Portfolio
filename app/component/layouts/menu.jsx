import Image from "next/image";
import Link from "next/link";

const Caret = () => (
  <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
    <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export default function Menu() {
  return (
    <nav
      aria-label="Primary"
      className="absolute inset-x-0 top-0 z-20 grid h-24 grid-cols-[1fr_auto_1fr] items-center px-6 font-ui md:pl-[120px] md:pr-[100px]"
    >
      <div className="hidden items-center gap-12 md:flex">
        <Link href="/work" className="nav-link">Work</Link>
        <Link href="/services" className="nav-link">Services <Caret /></Link>
        <Link href="/industries" className="nav-link">Industries <Caret /></Link>
      </div>

      <Link href="/" className="col-start-2 justify-self-center">
        <Image
          src="/rhylelogo.webp"
          alt="Rhyle&whale"
          width={180}
          height={40}
          priority
          className="h-12 w-auto md:h-16"
        />
      </Link>

      <div className="col-start-3 flex items-center justify-end gap-10">
        <Link href="/about" className="nav-link hidden md:inline-flex">Company <Caret /></Link>
        <Link href="/philosophy" className="nav-link hidden md:inline-flex">Philosophy</Link>
        <Link href="/contact" className="btn-blue">Let’s Talk</Link>
      </div>
    </nav>
  );
}