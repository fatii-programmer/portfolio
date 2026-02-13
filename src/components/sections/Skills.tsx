"use client";

import { useEffect, useState, useRef } from "react";

const skills = [
  { name: "HTML", level: 90, emoji: "🧱", color: "var(--yellow)" },
  { name: "CSS", level: 85, emoji: "🎨", color: "var(--blue)" },
  { name: "JavaScript", level: 75, emoji: "⚡", color: "var(--yellow)" },
  { name: "TypeScript", level: 70, emoji: "💎", color: "var(--blue)" },
  { name: "Next.js", level: 75, emoji: "🚀", color: "var(--purple)" },
  { name: "Tailwind CSS", level: 90, emoji: "🌊", color: "var(--mint)" },
];

export default function Skills() {
  const [animated, setAnimated] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setAnimated(true), 200);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--foreground)] mb-4">
            My Skills 🛠️
          </h2>
          <p className="text-[var(--muted)] text-lg max-w-xl mx-auto">
            Technologies I use to bring your ideas to life!
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className="bg-[var(--card)] rounded-2xl p-6 shadow-lg border border-[var(--border)] hover:shadow-xl transition-shadow animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{skill.emoji}</span>
                  <span className="font-semibold text-[var(--foreground)]">
                    {skill.name}
                  </span>
                </div>
                <span
                  className="text-sm font-bold px-3 py-1 rounded-full"
                  style={{ backgroundColor: skill.color, color: "#2d2d2d" }}
                >
                  {skill.level}%
                </span>
              </div>

              {/* Progress Bar */}
              <div className="h-3 bg-[var(--border)] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-1000 ease-out"
                  style={{
                    width: animated ? `${skill.level}%` : "0%",
                    backgroundColor: skill.color,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Additional Note */}
        <div className="text-center mt-12">
          <p className="text-[var(--muted)] bg-[var(--card)] inline-block px-6 py-3 rounded-full shadow-md border border-[var(--border)]">
            🌱 Always learning more... <span className="text-[var(--purple-dark)]">React, Node.js, and beyond!</span>
          </p>
        </div>
      </div>
    </section>
  );
}
