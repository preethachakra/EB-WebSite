// CompanyCarousel.tsx
// Self-contained — no global CSS needed. Keyframes injected via useEffect.
// Usage: <CompanyCarousel companies={companies} />

import React, { useEffect } from "react";

export interface Company {
  name: string;
  logo: string;
  url: string;
  alt: string;
}

interface CompanyCarouselProps {
  companies?: Company[];
  /** px per second — default 60 */
  speed?: number;
  /** gap between cards in px — default 32 */
  gap?: number;
}

// ─── Dummy data ───────────────────────────────────────────────────────────────
export const DUMMY_COMPANIES: Company[] = [
  { name: "Google",    logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",                  url: "https://google.com",    alt: "Google logo"    },
  { name: "Microsoft", logo: "https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg",         url: "https://microsoft.com", alt: "Microsoft logo" },
  { name: "Amazon",    logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",                       url: "https://amazon.com",    alt: "Amazon logo"    },
  { name: "Meta",      logo: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg",          url: "https://meta.com",      alt: "Meta logo"      },
  { name: "Apple",     logo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",                  url: "https://apple.com",     alt: "Apple logo"     },
  { name: "Netflix",   logo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",                 url: "https://netflix.com",   alt: "Netflix logo"   },
  { name: "Spotify",   logo: "https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg",        url: "https://spotify.com",   alt: "Spotify logo"   },
  { name: "Airbnb",    logo: "https://upload.wikimedia.org/wikipedia/commons/6/69/Airbnb_Logo_B%C3%A9lo.svg",            url: "https://airbnb.com",    alt: "Airbnb logo"    },
  { name: "Slack",     logo: "https://upload.wikimedia.org/wikipedia/commons/b/b9/Slack_Technologies_Logo.svg",          url: "https://slack.com",     alt: "Slack logo"     },
  { name: "Adobe",     logo: "https://upload.wikimedia.org/wikipedia/commons/8/8d/Adobe_Corporate_Logo.png",             url: "https://adobe.com",     alt: "Adobe logo"     },
];

// Injects keyframes once into <head> — safe to call multiple times
const STYLE_ID = "company-carousel-keyframes";
function injectKeyframes() {
  if (document.getElementById(STYLE_ID)) return;
  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = `
    @keyframes carousel-scroll-left {
      0%   { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }
    @keyframes carousel-scroll-right {
      0%   { transform: translateX(-50%); }
      100% { transform: translateX(0); }
    }
  `;
  document.head.appendChild(style);
}

// ─── Single company card ──────────────────────────────────────────────────────
const CompanyCard: React.FC<{ company: Company }> = ({ company }) => (
  <a
    href={"#"}
    // target="_blank"
    rel="noopener noreferrer"
    title={company.name}
    className="flex items-center"
    style={{ minWidth: "140px" }}
  >
    <img
      src={company.logo}
      alt={company.alt}
      className="max-h-16 max-w-[110px] object-contain"
      loading="lazy"
    />
  </a>
);

// ─── One scrolling row ────────────────────────────────────────────────────────
const ScrollTrack: React.FC<{
  companies: Company[];
  direction: "left" | "right";
  duration: number;
  gap: number;
}> = ({ companies, direction, duration, gap }) => {
  // Double the items so the loop is seamless
  const items = [...companies, ...companies];
  const animationName =
    direction === "left" ? "carousel-scroll-left" : "carousel-scroll-right";

  return (
    <div className="relative w-full overflow-hidden">
      {/* Left fade */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24"
        style={{ background: "linear-gradient(to right, hsl(var(--background)), transparent)" }}
      />
      {/* Right fade */}
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24"
        style={{ background: "linear-gradient(to left, hsl(var(--background)), transparent)" }}
      />

      <div
        className="flex w-max"
        style={{
          gap: `${gap}px`,
          animation: `${animationName} ${duration}s linear infinite`,
        }}
        onMouseEnter={(e) =>
          ((e.currentTarget as HTMLDivElement).style.animationPlayState = "paused")
        }
        onMouseLeave={(e) =>
          ((e.currentTarget as HTMLDivElement).style.animationPlayState = "running")
        }
      >
        {items.map((company, idx) => (
          <CompanyCard key={`${company.name}-${idx}`} company={company} />
        ))}
      </div>
    </div>
  );
};

// ─── Main export ──────────────────────────────────────────────────────────────
const CompanyCarousel: React.FC<CompanyCarouselProps> = ({
  companies = DUMMY_COMPANIES,
  speed = 60,
  gap = 42,
}) => {
  // Inject keyframes into <head> on mount
  useEffect(() => {
    injectKeyframes();
  }, []);

  // Estimate total strip width to calculate duration
  const cardWidth = 172; // approx card width in px
  const totalWidth = companies.length * (cardWidth + gap);
  const duration = totalWidth / speed;

  return (
    <section className="w-full py-10 space-y-5 overflow-hidden">
      <p className="text-center text-sm font-medium tracking-widest uppercase text-muted-foreground">
        Trusted by top companies
      </p>

      {/* Row 1 — left */}
      <ScrollTrack
        companies={companies}
        direction="left"
        duration={duration}
        gap={gap}
      />

      <div className="h-10"></div>

      {/* Row 2 — right, slightly different speed */}
      <ScrollTrack
        companies={companies.reverse()}
        direction="right"
        duration={duration * 1.15}
        gap={gap}
      />
    </section>
  );
};

export default CompanyCarousel;