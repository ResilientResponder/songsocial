/**
 * FOOTER SECTION
 * Purpose: Simple close, brand reinforcement, contact presence.
 * Design: Deep charcoal background, minimal content, gold accents
 */

import FadeIn from "./FadeIn";

export default function FooterSection() {
  return (
    <footer
      id="footer"
      className="py-16 sm:py-20"
      style={{ backgroundColor: '#1A1A1A' }}
    >
      <div className="max-w-4xl mx-auto px-6 text-center">
        {/* Gold rule */}
        <FadeIn>
          <div className="flex justify-center mb-10">
            <div className="w-12 h-px" style={{ backgroundColor: '#C5A880' }} />
          </div>
        </FadeIn>

        {/* Brand name */}
        <FadeIn delay={100}>
          <p
            className="text-2xl mb-2"
            style={{ color: '#F9F6F0', fontFamily: 'var(--font-serif)', fontWeight: 400 }}
          >
            SongSocial Co.
          </p>
        </FadeIn>

        {/* Tagline */}
        <FadeIn delay={200}>
          <p
            className="text-sm italic mb-8"
            style={{ color: '#C5A880', fontFamily: 'var(--font-serif)' }}
          >
            Where Your Story Becomes a Song.
          </p>
        </FadeIn>

        {/* Links */}
        <FadeIn delay={300}>
          <div className="flex items-center justify-center gap-6 mb-10">
            {[
              { label: "Contact Us", href: "mailto:hello@songsocial.co" },
              { label: "Privacy Policy", href: "#" },
              { label: "Terms of Service", href: "#" },
            ].map((link, i) => (
              <span key={link.label} className="flex items-center gap-6">
                {i > 0 && (
                  <span
                    className="w-px h-3"
                    style={{ backgroundColor: 'rgba(197, 168, 128, 0.3)' }}
                  />
                )}
                <a
                  href={link.href}
                  className="text-xs uppercase tracking-[0.15em] transition-colors duration-300 hover:opacity-80"
                  style={{ color: '#8C857B', fontFamily: 'var(--font-sans)' }}
                >
                  {link.label}
                </a>
              </span>
            ))}
          </div>
        </FadeIn>

        {/* Copyright */}
        <FadeIn delay={400}>
          <p
            className="text-xs"
            style={{ color: 'rgba(140, 133, 123, 0.5)', fontFamily: 'var(--font-sans)' }}
          >
            &copy; 2026 SongSocial Co. All rights reserved.
          </p>
        </FadeIn>
      </div>
    </footer>
  );
}
