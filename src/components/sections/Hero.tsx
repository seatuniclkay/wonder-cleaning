import { ButtonLink } from "@/components/ui/Button";
import { HeroVideo } from "./HeroVideo";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="hero-immersive">
      <HeroVideo />
      <div className="hero-copy pointer-events-none relative z-10 mx-auto w-full max-w-[1500px] px-5 text-center sm:px-10">
        <h1 id="hero-title" className="hero-heading">
          <span className="hero-line-mask">
            <span className="hero-line">Professional Cleaning,</span>
          </span>
          <span className="hero-line-mask">
            <span className="hero-line text-mint [--delay:0.12s]">
              Made Simple.
            </span>
          </span>
        </h1>
        <p className="animate-rise mx-auto mt-6 max-w-3xl text-base leading-relaxed text-white sm:text-lg [--delay:0.2s]">
          Reliable home and office cleaning services in Woodbridge,
          <br />
          tailored to your needs.
        </p>
        <div className="animate-rise pointer-events-auto mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 [--delay:0.28s]">
          <ButtonLink href="/get-a-quote" size="lg" arrow>
            Get a Quote
          </ButtonLink>
          <ButtonLink
            href="/services"
            size="lg"
            variant="outline-light"
            arrow
            className="border-white!"
          >
            Explore Services
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
