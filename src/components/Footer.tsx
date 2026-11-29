import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { SocialIcons } from "@/components/SocialIcons";
import { site } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer mt-auto">
      <div className="page-shell site-footer__inner">
        <div className="site-footer__main">
          <div className="site-footer__brand">
            <BrandLogo size="sm" wordmark />
            <p className="site-footer__tagline">
              Full-stack products from Kabul—auth, APIs, and polish.
            </p>
            <p className="site-footer__status">
              <span className="size-1.5 shrink-0 bg-accent" aria-hidden />
              {site.availability}
            </p>
          </div>

          <nav className="site-footer__nav" aria-label="Footer">
            {site.nav.map((item) => (
              <Link key={item.path} href={item.path} className="footer-link">
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="site-footer__connect">
            <a
              href={`mailto:${site.contact.email}`}
              className="site-footer__email"
            >
              {site.contact.email}
            </a>
            <div className="site-footer__social">
              <SocialIcons />
              <a
                href={site.contact.cv}
                download
                className="footer-link site-footer__cv"
              >
                CV ↓
              </a>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>
            © {year} {site.fullName}
          </p>
          <p>
            {site.brand}
            <span className="text-muted-dim"> · </span>
            build &amp; ship
          </p>
        </div>
      </div>
    </footer>
  );
}
