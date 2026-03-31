/**
 * STORY CATEGORIES SECTION
 * Purpose: Help visitors see their story belongs here. Emotionally framed, not just listed.
 * Design: Dark background with atmospheric image, elegant grid of categories
 */

import FadeIn from "./FadeIn";

const CATEGORIES_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663482362212/n65czqguvpefkpS99pNX7g/story-categories-bg-dYpac9dpNaAHUyQSag8dKj.webp";

const categories = [
  {
    title: "Celebrate",
    description:
      "For the milestones that demand more than a toast. A tribute to the joy, the journey, and the people who made it possible.",
  },
  {
    title: "Quinceañera",
    description:
      "Honor the transition, the family history, and the beautiful future ahead with a song that speaks to her unique spirit.",
  },
  {
    title: "Military Tribute",
    description:
      "A solemn, respectful honoring of service, sacrifice, and the quiet strength of those who stood on the line.",
  },
  {
    title: "Memorial",
    description:
      "Preserve the essence of a life beautifully lived. A lasting emotional artifact to bring comfort and keep their memory close.",
  },
  {
    title: "Diaspora & Cultural Celebration",
    description:
      "Weave the threads of heritage, journey, and belonging into a melody that honors where you come from and where you are.",
  },
  {
    title: "Family Legacy",
    description:
      "Capture the generational stories, the inside jokes, and the enduring love that binds your family together across time.",
  },
];

export default function StoryCategories() {
  return (
    <section
      id="story-categories"
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${CATEGORIES_BG})` }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0" style={{ backgroundColor: 'rgba(26, 26, 26, 0.88)' }} />

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        {/* Section title */}
        <FadeIn>
          <div className="text-center mb-16 sm:mb-20">
            <p
              className="uppercase tracking-[0.25em] text-xs mb-4"
              style={{ color: '#C5A880', fontFamily: 'var(--font-sans)' }}
            >
              Your Story Belongs Here
            </p>
            <h2
              className="text-3xl sm:text-4xl"
              style={{ color: '#F9F6F0', fontFamily: 'var(--font-serif)', fontWeight: 400 }}
            >
              What Kind of Story Is Yours?
            </h2>
          </div>
        </FadeIn>

        {/* Categories grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {categories.map((cat, i) => (
            <FadeIn key={cat.title} delay={i * 100}>
              <div className="group">
                {/* Gold accent line */}
                <div
                  className="w-6 h-px mb-5 transition-all duration-500 group-hover:w-12"
                  style={{ backgroundColor: '#C5A880' }}
                />
                {/* Title */}
                <h3
                  className="text-xl mb-3"
                  style={{ color: '#F9F6F0', fontFamily: 'var(--font-serif)', fontWeight: 400 }}
                >
                  {cat.title}
                </h3>
                {/* Description */}
                <p
                  className="text-sm leading-[1.8]"
                  style={{ color: 'rgba(249,246,240,0.6)', fontFamily: 'var(--font-sans)', fontWeight: 300 }}
                >
                  {cat.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
