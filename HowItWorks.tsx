/**
 * EMOTIONAL PROOF SECTION
 * Purpose: Show what the experience feels like. Story-based proof, not fake testimonials.
 * Design: Deep charcoal background with atmospheric image, large italic serif quote
 */

import FadeIn from "./FadeIn";

const PROOF_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663482362212/n65czqguvpefkpS99pNX7g/emotional-proof-bg-6nAwzm6LjM4ewstvRKswSp.webp";

export default function EmotionalProof() {
  return (
    <section
      id="emotional-proof"
      className="relative py-28 sm:py-36 md:py-44 overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${PROOF_BG})` }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0" style={{ backgroundColor: 'rgba(26, 26, 26, 0.78)' }} />

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        {/* Decorative quotation mark */}
        <FadeIn>
          <p
            className="text-7xl sm:text-8xl leading-none mb-6"
            style={{ color: '#C5A880', fontFamily: 'var(--font-serif)', opacity: 0.35 }}
          >
            &ldquo;
          </p>
        </FadeIn>

        {/* Quote */}
        <FadeIn delay={200}>
          <blockquote
            className="text-xl sm:text-2xl md:text-[1.65rem] leading-[1.7] mb-10"
            style={{ color: '#F9F6F0', fontFamily: 'var(--font-serif)', fontWeight: 400, fontStyle: 'italic' }}
          >
            When the first chorus played, the whole room went entirely still. It wasn't just a song about my grandfather — it felt like he was in the room with us. They didn't just write lyrics — they somehow captured the exact feeling of sitting on his front porch in the summer. It is the most valuable thing our family owns.
          </blockquote>
        </FadeIn>

        {/* Gold rule */}
        <FadeIn delay={350}>
          <div className="flex justify-center mb-6">
            <div className="w-12 h-px" style={{ backgroundColor: '#C5A880' }} />
          </div>
        </FadeIn>

        {/* Attribution */}
        <FadeIn delay={450}>
          <p
            className="text-sm uppercase tracking-[0.2em]"
            style={{ color: '#C5A880', fontFamily: 'var(--font-sans)', fontWeight: 400 }}
          >
            A Family's Premiere Moment
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
