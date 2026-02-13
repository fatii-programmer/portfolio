"use client";

import { useEffect, useRef, useState } from "react";

const reasons = [
  {
    title: "Clean Code",
    description: "Well-organized, commented, and maintainable code that follows best practices",
    emoji: "✨",
    color: "var(--pink)",
  },
  {
    title: "Pixel Perfect",
    description: "Attention to every detail ensures your design is implemented flawlessly",
    emoji: "🎯",
    color: "var(--blue)",
  },
  {
    title: "Fast Delivery",
    description: "Quick turnaround without compromising on quality or functionality",
    emoji: "⚡",
    color: "var(--yellow)",
  },
  {
    title: "Responsive Design",
    description: "Websites that look amazing on all devices - mobile, tablet, and desktop",
    emoji: "📱",
    color: "var(--mint)",
  },
  {
    title: "SEO Friendly",
    description: "Optimized structure and performance for better search engine rankings",
    emoji: "🔍",
    color: "var(--purple)",
  },
  {
    title: "Great Communication",
    description: "Regular updates and quick responses throughout the project",
    emoji: "💬",
    color: "var(--pink)",
  },
];

export default function WhyChooseMe() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 px-4 sm:px-6 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 gradient-animated opacity-5" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-[var(--purple)]/20 rounded-full text-sm font-medium text-[var(--purple-dark)] mb-4">
            Why Work With Me?
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--foreground)] mb-4">
            What Sets Me Apart 🌟
          </h2>
          <p className="text-[var(--muted)] text-lg max-w-xl mx-auto">
            I bring more than just code - I bring dedication, creativity, and passion to every project!
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, index) => (
            <div
              key={reason.title}
              className={`group bg-[var(--card)] rounded-3xl p-6 shadow-lg border border-[var(--border)] hover:shadow-xl hover:-translate-y-1 transition-all duration-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform shadow-md"
                style={{ backgroundColor: reason.color }}
              >
                {reason.emoji}
              </div>
              <h3 className="font-bold text-[var(--foreground)] mb-2 group-hover:text-[var(--purple-dark)] transition-colors">
                {reason.title}
              </h3>
              <p className="text-[var(--muted)] text-sm leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-[var(--muted)] bg-[var(--card)] inline-block px-8 py-4 rounded-full shadow-md border border-[var(--border)]">
            💯 <span className="font-semibold text-[var(--foreground)]">100% Satisfaction Guaranteed</span> - Your happiness is my priority!
          </p>
        </div>
      </div>
    </section>
  );
}
