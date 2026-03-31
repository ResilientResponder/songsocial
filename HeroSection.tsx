/**
 * EMOTIONAL BRIDGE SECTION
 * Purpose: Deepen the emotional case before explanation. Story-first copy that makes the visitor feel seen.
 * Design: Warm cream background, narrow text column, generous padding, editorial feel
 */

import FadeIn from "./FadeIn";

const BRIDGE_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663482362212/n65czqguvpefkpS99pNX7g/emotional-bridge-MhJ4nxCBaf9LjxxZ7fZRE4.webp";

export default function EmotionalBridge() {
  return (
    <section
      id="emotional-bridge"
      className="py-24 sm:py-32 md:py-40"
      style={{ backgroundColor: '#F9F6F0' }}
    >
      <div className="max-w-4xl mx-auto px-6">
        {/* Gold rule */}
        <FadeIn>
          <div className="flex justify-center mb-16">
            <div className="w-16 h-px" style={{ backgroundColor: '#C5A880' }} />
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
          {/* Image */}
          <FadeIn>
            <div className="relative">
              <img
                src={BRIDGE_IMG}
                alt="Hands holding a cherished old photograph"
                className="w-full object-cover"
                style={{ borderRadius: '2px', aspectRatio: '4/3' }}
              />
              <div
                className="absolute -bottom-3 -right-3 w-full h-full border -z-10"
                style={{ borderColor: '#C5A880', borderRadius: '2px' }}
              />
            </div>
          </FadeIn>

          {/* Copy */}
          <FadeIn delay={200}>
            <div className="max-w-lg">
              <p
                className="text-xl sm:text-2xl leading-[1.7] mb-6"
                style={{ color: '#1A1A1A', fontFamily: 'var(--font-serif)', fontWeight: 400 }}
              >
                You have stories that deserve to be remembered.
              </p>
              <p
                className="text-base leading-[1.8] mb-6"
                style={{ color: '#4A4540', fontFamily: 'var(--font-sans)', fontWeight: 300 }}
              >
                The quiet moments that changed everything. The legacy of a family. The celebration of a life well-lived. These are not just memories — they are the foundation of who you are.
              </p>
              <p
                className="text-base leading-[1.8] mb-6"
                style={{ color: '#4A4540', fontFamily: 'var(--font-sans)', fontWeight: 300 }}
              >
                We believe these stories should not fade into the background. They should be honored, felt, and passed down.
              </p>
              <p
                className="text-base leading-[1.8]"
                style={{ color: '#4A4540', fontFamily: 'var(--font-sans)', fontWeight: 300 }}
              >
                We listen to the heart of your experience and craft an original song that captures the exact emotion of your most important chapters.{' '}
                <em
                  style={{ fontFamily: 'var(--font-serif)', color: '#8C857B' }}
                >
                  A premiere moment waiting to happen.
                </em>
              </p>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
