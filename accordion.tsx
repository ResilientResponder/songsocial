/**
 * FINAL CTA SECTION
 * Purpose: Close the page with emotional conviction and clear action.
 * Design: Warm cream background, centered text, strong gold CTA button
 */

import FadeIn from "./FadeIn";

export default function FinalCTA() {
  return (
    <section
      id="final-cta"
      className="py-28 sm:py-36 md:py-44"
      style={{ backgroundColor: '#F9F6F0' }}
    >
      <div className="max-w-2xl mx-auto px-6 text-center">
        {/* Gold rule */}
        <FadeIn>
          <div className="flex justify-center mb-12">
            <div className="w-16 h-px" style={{ backgroundColor: '#C5A880' }} />
          </div>
        </FadeIn>

        {/* Headline */}
        <FadeIn delay={150}>
          <h2
            className="text-3xl sm:text-4xl md:text-5xl leading-[1.2] mb-6"
            style={{ color: '#1A1A1A', fontFamily: 'var(--font-serif)', fontWeight: 400 }}
          >
            Some stories are too important<br />
            <em className="italic" style={{ color: '#8C857B' }}>to leave unwritten.</em>
          </h2>
        </FadeIn>

        {/* Subheadline */}
        <FadeIn delay={300}>
          <p
            className="text-lg leading-relaxed mb-10 max-w-lg mx-auto"
            style={{ color: '#6B6560', fontFamily: 'var(--font-sans)', fontWeight: 300 }}
          >
            Let us help you preserve your most meaningful memory in a song that will last a lifetime.
          </p>
        </FadeIn>

        {/* CTA Button */}
        <FadeIn delay={450}>
          <a
            href="#offers"
            className="inline-block px-12 py-4 text-sm uppercase tracking-[0.2em] transition-all duration-300 hover:shadow-lg"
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
      </div>
    </section>
  );
}
