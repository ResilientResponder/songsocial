/**
 * HOW IT WORKS SECTION
 * Purpose: Remove confusion simply. 3 steps only.
 * Design: Warm cream background, clean 3-column layout, gold step numbers
 */

import FadeIn from "./FadeIn";

const steps = [
  {
    number: "01",
    title: "Tell Us Your Story",
    description:
      "Share the details, the names, the places, and the quiet moments that matter most. We listen closely to the heartbeat of your memory.",
  },
  {
    number: "02",
    title: "We Write Your Song",
    description:
      "Our storytellers and musicians craft an original piece of music, weaving your personal history into every lyric and melody.",
  },
  {
    number: "03",
    title: "Your Premiere Arrives",
    description:
      "You receive a studio-quality song and full lyric sheet, ready for the moment you press play and share it with the people you love.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="py-24 sm:py-32"
      style={{ backgroundColor: '#F4F0E8' }}
    >
      <div className="max-w-5xl mx-auto px-6">
        {/* Section title */}
        <FadeIn>
          <div className="text-center mb-16 sm:mb-20">
            <p
              className="uppercase tracking-[0.25em] text-xs mb-4"
              style={{ color: '#C5A880', fontFamily: 'var(--font-sans)' }}
            >
              The Process
            </p>
            <h2
              className="text-3xl sm:text-4xl"
              style={{ color: '#1A1A1A', fontFamily: 'var(--font-serif)', fontWeight: 400 }}
            >
              How It Works
            </h2>
          </div>
        </FadeIn>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {steps.map((step, i) => (
            <FadeIn key={step.number} delay={i * 150}>
              <div className="text-center md:text-left">
                {/* Step number */}
                <p
                  className="text-5xl mb-4"
                  style={{ color: '#C5A880', fontFamily: 'var(--font-serif)', fontWeight: 400, opacity: 0.5 }}
                >
                  {step.number}
                </p>
                {/* Gold rule */}
                <div
                  className="w-8 h-px mb-6 mx-auto md:mx-0"
                  style={{ backgroundColor: '#C5A880' }}
                />
                {/* Title */}
                <h3
                  className="text-xl mb-4"
                  style={{ color: '#1A1A1A', fontFamily: 'var(--font-serif)', fontWeight: 500 }}
                >
                  {step.title}
                </h3>
                {/* Description */}
                <p
                  className="text-sm leading-[1.8]"
                  style={{ color: '#6B6560', fontFamily: 'var(--font-sans)', fontWeight: 300 }}
                >
                  {step.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
