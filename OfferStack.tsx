/**
 * FAQ SECTION
 * Purpose: Remove final friction. Answer practical questions.
 * Design: Warm cream background, clean accordion layout, gold accents
 */

import { useState } from "react";
import FadeIn from "./FadeIn";

const faqs = [
  {
    question: "How does the process work?",
    answer:
      "You share your story with us — the names, the places, the feelings. Our team of writers and musicians then craft an original song based entirely on your memories. Within a few days, your studio-quality song is delivered to you, ready for its premiere.",
  },
  {
    question: "Is the song truly original?",
    answer:
      "Absolutely. We do not use templates, algorithms, or automated music. Every lyric is written by a human storyteller, and every melody is composed specifically for your story.",
  },
  {
    question: "What if I want to change something?",
    answer:
      "We want your song to feel exactly right. That is why we include one revision with every order to ensure the details and the emotion align perfectly with your memory.",
  },
  {
    question: "Can you write songs in Spanish?",
    answer:
      "Yes. We are honored to craft songs in Spanish, ensuring the cultural and emotional nuance of your story translates beautifully into the music.",
  },
  {
    question: "When will I receive my song?",
    answer:
      "For our single song and Full Story Experience, your premiere will arrive within 5 business days. Our extended collections are delivered over a thoughtfully paced schedule to honor the depth of the work.",
  },
  {
    question: "Do you create memorial songs?",
    answer:
      "Yes. Creating a memorial song is a profound responsibility that we handle with the utmost care, respect, and emotional restraint. It is a beautiful way to keep a loved one's legacy present.",
  },
];

function FAQItem({ question, answer, isOpen, onClick }: {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}) {
  return (
    <div
      className="border-b transition-colors duration-300"
      style={{ borderColor: '#E8E3DA' }}
    >
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between py-6 text-left group"
      >
        <h3
          className="text-base sm:text-lg pr-4"
          style={{ color: '#1A1A1A', fontFamily: 'var(--font-serif)', fontWeight: 400 }}
        >
          {question}
        </h3>
        <span
          className="flex-shrink-0 text-xl transition-transform duration-300"
          style={{
            color: '#C5A880',
            fontFamily: 'var(--font-serif)',
            transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
          }}
        >
          +
        </span>
      </button>
      <div
        className="overflow-hidden transition-all duration-500 ease-in-out"
        style={{
          maxHeight: isOpen ? '300px' : '0',
          opacity: isOpen ? 1 : 0,
        }}
      >
        <p
          className="pb-6 text-sm leading-[1.8] max-w-2xl"
          style={{ color: '#6B6560', fontFamily: 'var(--font-sans)', fontWeight: 300 }}
        >
          {answer}
        </p>
      </div>
    </div>
  );
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="py-24 sm:py-32"
      style={{ backgroundColor: '#F4F0E8' }}
    >
      <div className="max-w-3xl mx-auto px-6">
        {/* Section title */}
        <FadeIn>
          <div className="text-center mb-14 sm:mb-18">
            <p
              className="uppercase tracking-[0.25em] text-xs mb-4"
              style={{ color: '#C5A880', fontFamily: 'var(--font-sans)' }}
            >
              Common Questions
            </p>
            <h2
              className="text-3xl sm:text-4xl"
              style={{ color: '#1A1A1A', fontFamily: 'var(--font-serif)', fontWeight: 400 }}
            >
              Before You Begin
            </h2>
          </div>
        </FadeIn>

        {/* FAQ items */}
        <FadeIn delay={150}>
          <div>
            {faqs.map((faq, i) => (
              <FAQItem
                key={i}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === i}
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              />
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
