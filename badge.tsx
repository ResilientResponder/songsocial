/**
 * OFFER STACK SECTION
 * Purpose: Show pricing simply and clearly. 4 offers only.
 * Design: Warm cream background, clean card layout, $89 highlighted as recommended
 */

import FadeIn from "./FadeIn";

const offers = [
  {
    title: "Your Story, In a Song",
    price: "$49",
    description: [
      "One original song written from your story",
      "Real names, places, and personal details included",
      "Built from a real memory, not a template",
      "Delivered within 5 business days",
      "One included revision if needed",
      "High-quality audio and full lyric sheet",
    ],
    cta: "Start This Song",
    featured: false,
  },
  {
    title: "The Full Story Experience",
    price: "$89",
    description: [
      "One original song written from your story",
      "Custom visual artwork designed to match the story",
      "A complete audio and visual keepsake experience",
      "Delivered within 5 business days",
      "One included revision if needed",
      "High-quality audio, artwork, and full lyric sheet",
    ],
    cta: "Start The Experience",
    featured: true,
    badge: "Most Complete",
  },
  {
    title: "The Extended Story",
    subtitle: "5 Songs",
    price: "$179",
    description: [
      "Five original songs written from one story",
      "Each song captures a different chapter or emotional turn",
      "A deeper, more complete storytelling experience",
      "Delivered as a full collection",
      "High-quality audio and full lyric sheets",
      "Designed for stories that go beyond a single moment",
    ],
    cta: "Start The Extended Story",
    featured: false,
  },
  {
    title: "The Full Story Album",
    subtitle: "10 Songs",
    price: "$299",
    description: [
      "Ten original songs from one complete story",
      "Each song captures a different chapter",
      "Real names, places, and moments woven into lyrics",
      "Delivered over 10 to 14 premiere days",
      "A complete emotional arc from beginning to legacy",
      "A lasting personal archive, not a one-time gift",
    ],
    cta: "Start The Legacy Album",
    featured: false,
  },
];

export default function OfferStack() {
  return (
    <section
      id="offers"
      className="py-24 sm:py-32"
      style={{ backgroundColor: '#F9F6F0' }}
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Section title */}
        <FadeIn>
          <div className="text-center mb-16 sm:mb-20">
            <p
              className="uppercase tracking-[0.25em] text-xs mb-4"
              style={{ color: '#C5A880', fontFamily: 'var(--font-sans)' }}
            >
              Choose Your Story
            </p>
            <h2
              className="text-3xl sm:text-4xl mb-4"
              style={{ color: '#1A1A1A', fontFamily: 'var(--font-serif)', fontWeight: 400 }}
            >
              Every Story Deserves Its Song
            </h2>
            <p
              className="text-base max-w-lg mx-auto"
              style={{ color: '#8C857B', fontFamily: 'var(--font-sans)', fontWeight: 300 }}
            >
              From a single cherished memory to a complete life story — find the experience that matches the depth of your story.
            </p>
          </div>
        </FadeIn>

        {/* Offer cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {offers.map((offer, i) => (
            <FadeIn key={offer.title} delay={i * 100}>
              <div
                className="relative flex flex-col h-full p-6 sm:p-8 transition-all duration-300"
                style={{
                  backgroundColor: offer.featured ? '#1A1A1A' : '#FFFFFF',
                  border: offer.featured ? '1px solid #C5A880' : '1px solid #E8E3DA',
                  borderRadius: '2px',
                }}
                onMouseEnter={(e) => {
                  if (!offer.featured) {
                    e.currentTarget.style.borderColor = '#C5A880';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!offer.featured) {
                    e.currentTarget.style.borderColor = '#E8E3DA';
                  }
                }}
              >
                {/* Badge */}
                {offer.badge && (
                  <div
                    className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 text-xs uppercase tracking-[0.15em]"
                    style={{
                      backgroundColor: '#C5A880',
                      color: '#1A1A1A',
                      fontFamily: 'var(--font-sans)',
                      fontWeight: 700,
                      borderRadius: '1px',
                    }}
                  >
                    {offer.badge}
                  </div>
                )}

                {/* Title */}
                <h3
                  className="text-lg mb-1"
                  style={{
                    color: offer.featured ? '#F9F6F0' : '#1A1A1A',
                    fontFamily: 'var(--font-serif)',
                    fontWeight: 500,
                  }}
                >
                  {offer.title}
                </h3>
                {offer.subtitle && (
                  <p
                    className="text-xs uppercase tracking-[0.15em] mb-4"
                    style={{
                      color: offer.featured ? '#C5A880' : '#8C857B',
                      fontFamily: 'var(--font-sans)',
                    }}
                  >
                    {offer.subtitle}
                  </p>
                )}
                {!offer.subtitle && <div className="mb-4" />}

                {/* Price */}
                <p
                  className="text-3xl mb-6"
                  style={{
                    color: offer.featured ? '#C5A880' : '#1A1A1A',
                    fontFamily: 'var(--font-serif)',
                    fontWeight: 400,
                  }}
                >
                  {offer.price}
                </p>

                {/* Gold rule */}
                <div
                  className="w-8 h-px mb-6"
                  style={{ backgroundColor: offer.featured ? '#C5A880' : '#E8E3DA' }}
                />

                {/* Description */}
                <ul className="flex-1 space-y-3 mb-8">
                  {offer.description.map((item, j) => (
                    <li
                      key={j}
                      className="text-sm leading-relaxed flex items-start gap-2"
                      style={{
                        color: offer.featured ? 'rgba(249,246,240,0.7)' : '#6B6560',
                        fontFamily: 'var(--font-sans)',
                        fontWeight: 300,
                      }}
                    >
                      <span
                        className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0"
                        style={{ backgroundColor: '#C5A880' }}
                      />
                      {item}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href="#final-cta"
                  className="block text-center py-3 px-6 text-xs uppercase tracking-[0.15em] transition-all duration-300"
                  style={{
                    backgroundColor: offer.featured ? '#C5A880' : 'transparent',
                    color: offer.featured ? '#1A1A1A' : '#C5A880',
                    border: offer.featured ? '1px solid #C5A880' : '1px solid #C5A880',
                    fontFamily: 'var(--font-sans)',
                    fontWeight: 700,
                    borderRadius: '2px',
                  }}
                  onMouseEnter={(e) => {
                    if (offer.featured) {
                      e.currentTarget.style.backgroundColor = '#d4bc9a';
                    } else {
                      e.currentTarget.style.backgroundColor = '#C5A880';
                      e.currentTarget.style.color = '#1A1A1A';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (offer.featured) {
                      e.currentTarget.style.backgroundColor = '#C5A880';
                    } else {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.color = '#C5A880';
                    }
                  }}
                >
                  {offer.cta}
                </a>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
