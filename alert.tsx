/**
 * HERO SECTION
 * Purpose: Immediate emotional clarity, premium first impression, strong CTA
 * Design: Full-viewport, cinematic background image with dark overlay, cream/gold text
 */

import FadeIn from "./FadeIn";

const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663482362212/n65czqguvpefkpS99pNX7g/hero-bg-8k4dU956fm3YYtoRxzAS2o.webp";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${HERO_BG})` }}
      />
      {/* Dark overlay for text readability */}
      <div className="absolute inset-0" style={{ backgroundColor: 'rgba(26, 26, 26, 0.65)' }} />

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center py-24">
        {/* Brand name */}
        <FadeIn>
          <p
            className="uppercase tracking-[0.25em] text-sm mb-8"
            style={{ color: '#C5A880', fontFamily: 'var(--font-sans)', fontWeight: 400 }}
          >
            SongSocial Co.
          </p>
        </FadeIn>

        {/* Headline */}
        <FadeIn delay={150}>
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1] mb-6"
            style={{ color: '#F9F6F0', fontFamily: 'var(--font-serif)', fontWeight: 400 }}
          >
            Where Your Story<br />
            <em className="italic" style={{ color: '#C5A880' }}>Becomes a Song.</em>
          </h1>
        </FadeIn>

        {/* Subheadline */}
        <FadeIn delay={300}>
          <p
            className="text-lg sm:text-xl leading-relaxed mb-10 max-w-xl mx-auto"
            style={{ color: 'rgba(249, 246, 240, 0.85)', fontFamily: 'var(--font-sans)', fontWeight: 300 }}
          >
            We transform your most meaningful memories into original, studio-quality music. A preserved moment, an emotional artifact, a legacy kept forever.
          </p>
        </FadeIn>

        {/* CTA Button */}
        <FadeIn delay={450}>
          <a
            href="#offers"
            className="inline-block px-10 py-4 text-sm uppercase tracking-[0.2em] transition-all duration-300 hover:shadow-lg"
            style={{
              backgroundColor: '#C5A880',
              color: '#1A1A1A',
              fontFamily: 'var(--font-sans)',
              fontWeight: 700,
              borderRadius: '2px',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#d4bc9a';
              e.currentTarget.style.boxShadow = '0 0 30px rgba(197, 168, 128, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#C5A880';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            Begin Your Story
          </a>
        </FadeIn>

        {/* Supporting line */}
        <FadeIn delay={600}>
          <p
            className="mt-8 text-xs uppercase tracking-[0.15em]"
            style={{ color: 'rgba(197, 168, 128, 0.6)', fontFamily: 'var(--font-sans)' }}
          >
            Original music written from real human moments. Not a template. Not an algorithm.
          </p>
        </FadeIn>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div
          className="w-px h-12 animate-pulse"
          style={{ backgroundColor: 'rgba(197, 168, 128, 0.4)' }}
        />
      </div>
    </section>
  );
}
