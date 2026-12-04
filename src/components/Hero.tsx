import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="hero relative overflow-hidden border-b border-border">
      <div className="page-shell hero__grid">
        <div className="hero__copy">
          <p className="animate-rise font-mono text-[13px] text-muted">
            {site.fullName}
            <span className="text-muted-dim"> · </span>
            {site.location}
          </p>

          <h1 className="hero__title animate-rise delay-1">
            {site.brand}
          </h1>

          <p className="hero__lede animate-rise delay-2">
            {site.headline}
          </p>

          <div className="hero__actions animate-rise delay-3">
            <Link href="/#work" className="btn btn-primary">
              View work
            </Link>
            <a
              href={site.contact.cv}
              download
              className="font-mono text-sm text-muted transition-colors hover:text-accent"
            >
              Download CV ↓
            </a>
          </div>
        </div>

        <div className="hero__photo animate-rise delay-2">
          <div className="hero-photo-wrap">
            <span className="hero-dot hero-dot--a" aria-hidden />
            <span className="hero-dot hero-dot--b" aria-hidden />
            <span className="hero-dot hero-dot--c" aria-hidden />
            <div className="hero-photo relative overflow-hidden bg-surface-2">
              <Image
                src={site.profileImage}
                alt={site.fullName}
                fill
                priority
                sizes="(max-width: 700px) 58vw, (max-width: 1024px) 36vw, 420px"
                className="object-cover object-[center_top] saturate-[0.94] contrast-[1.03]"
              />
              <div className="hero-photo-veil" aria-hidden />
            </div>
          </div>
        </div>
      </div>

      <div className="relative flex justify-center pb-8 sm:pb-10">
        <Link
          href="/#work"
          className="scroll-mouse"
          aria-label="Scroll to work"
        >
          <span className="scroll-mouse__wheel" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
