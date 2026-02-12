import Image from "next/image";
import { Github, Linkedin, ArrowDown } from "lucide-react";

export function HeroSection() {
  return (
    <section
      id="home"
      className="circuit-bg relative flex min-h-screen items-center justify-center overflow-hidden px-6"
    >
      {/* Subtle grid lines */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.03]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              "linear-gradient(hsl(195 100% 50%) 1px, transparent 1px), linear-gradient(90deg, hsl(195 100% 50%) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center gap-12 py-32 lg:flex-row lg:gap-20">
        {/* Text content */}
        <div className="flex-1 text-center lg:text-left">
          <p className="mb-4 text-sm font-medium uppercase tracking-widest text-primary animate-fade-in-up">
            {"Electronics & Communication Engineer"}
          </p>
          <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight text-card-foreground sm:text-5xl lg:text-6xl animate-fade-in-up animation-delay-200 text-balance">
            {"Pandimurugan "}
            <span className="text-primary">{"P"}</span>
          </h1>
          <p className="mb-2 text-xl font-medium text-card-foreground/80 animate-fade-in-up animation-delay-200">
            {"Embedded Systems & FPGA Design Enthusiast"}
          </p>
          <p className="mb-8 max-w-xl text-base leading-relaxed text-muted-foreground animate-fade-in-up animation-delay-400 mx-auto lg:mx-0">
            {"Building Secure, Efficient, and Practical Hardware Solutions. Electronics and Communication Engineering graduate focused on embedded systems, FPGA-based digital design, and secure IoT applications."}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 lg:justify-start animate-fade-in-up animation-delay-600">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110 glow-blue"
            >
              {"View Projects"}
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary px-6 py-3 text-sm font-semibold text-secondary-foreground transition-all hover:border-primary hover:text-primary"
            >
              {"Contact Me"}
            </a>
          </div>

          {/* Social icons */}
          <div className="mt-8 flex items-center justify-center gap-4 lg:justify-start animate-fade-in-up animation-delay-600">
            <a
              href="https://github.com/IGRIS-coder"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-border p-2.5 text-muted-foreground transition-all hover:border-primary hover:text-primary"
              aria-label="GitHub profile"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/pandimurugan-p"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-border p-2.5 text-muted-foreground transition-all hover:border-primary hover:text-primary"
              aria-label="LinkedIn profile"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Profile image */}
        <div className="relative flex-shrink-0 animate-fade-in-up animation-delay-400">
          <div className="glow-blue-strong relative h-64 w-64 overflow-hidden rounded-full border-2 border-primary/30 sm:h-80 sm:w-80">
            <Image
              src="/profileimage.png"
              alt="Pandimurugan P - Electronics and Communication Engineer"
              fill
              sizes="(max-width: 640px) 256px, 320px"
              className="object-cover"
              priority
            />
          </div>
          {/* Decorative ring */}
          <div className="absolute -inset-3 rounded-full border border-primary/10 animate-pulse-glow" />
          <div className="absolute -inset-6 rounded-full border border-primary/5" />
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground transition-colors hover:text-primary"
        aria-label="Scroll to about section"
      >
        <ArrowDown className="h-5 w-5 animate-bounce" />
      </a>
    </section>
  );
}
