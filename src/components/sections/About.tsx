export default function About() {
  return (
    <section className="py-20 px-4 sm:px-6 bg-[var(--card)] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[var(--pink)]/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[var(--blue)]/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Avatar Side */}
          <div className="flex justify-center lg:justify-start animate-slide-in-left">
            <div className="relative">
              {/* Decorative rings */}
              <div className="absolute inset-0 w-64 h-64 bg-[var(--pink)]/30 rounded-full blur-xl" />
              <div className="absolute -inset-4 border-2 border-[var(--purple)]/30 rounded-full animate-pulse-soft" />
              <div className="absolute -inset-8 border border-[var(--blue)]/20 rounded-full animate-pulse-soft delay-300" />
              <div className="absolute -inset-12 border border-dashed border-[var(--pink)]/20 rounded-full animate-rotate" />

              {/* Main Avatar */}
              <div className="relative w-56 h-56 bg-gradient-to-br from-[var(--pink)] via-[var(--purple)] to-[var(--blue)] rounded-full flex items-center justify-center text-8xl shadow-2xl animate-gradient">
                👩‍💻
              </div>

              {/* Floating badges */}
              <div className="absolute -right-4 top-4 bg-[var(--mint)] rounded-full px-4 py-2 text-sm font-semibold animate-float shadow-lg text-[#2d2d2d]">
                💻 Coder
              </div>
              <div className="absolute -left-4 bottom-8 bg-[var(--yellow)] rounded-full px-4 py-2 text-sm font-semibold animate-float delay-300 shadow-lg text-[#2d2d2d]">
                🎨 Creative
              </div>
              <div className="absolute -right-2 bottom-16 bg-[var(--blue)] rounded-full px-4 py-2 text-sm font-semibold animate-float delay-500 shadow-lg text-[#2d2d2d]">
                ✨ Passionate
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="text-center lg:text-left animate-slide-in-right">
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--foreground)] mb-6">
              About Me 💫
            </h2>

            <div className="space-y-4 text-[var(--muted)] leading-relaxed">
              <p>
                Hey there! I&apos;m <span className="text-[var(--purple-dark)] font-semibold">Fatima</span>,
                a passionate frontend developer who loves turning ideas into beautiful,
                functional websites! 🌟
              </p>
              <p>
                I specialize in <span className="text-[var(--pink-dark)] font-semibold">Next.js</span> and{" "}
                <span className="text-[var(--blue-dark)] font-semibold">Tailwind CSS</span> to build
                fast, responsive, and delightful web experiences that users love.
              </p>
              <p>
                When I&apos;m not coding, I&apos;m learning new things to level up my skills!
                Currently available on Fiverr for your next amazing project 🎀
              </p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 mt-8">
              {[
                { emoji: "🎨", text: "Creative", bg: "var(--pink)" },
                { emoji: "⚡", text: "Fast Learner", bg: "var(--blue)" },
                { emoji: "💬", text: "Communicative", bg: "var(--mint)" },
                { emoji: "🎯", text: "Detail-Oriented", bg: "var(--yellow)" },
              ].map((tag) => (
                <span
                  key={tag.text}
                  className="px-4 py-2 rounded-full text-sm font-medium text-[#2d2d2d] shadow-md hover:scale-105 transition-transform"
                  style={{ backgroundColor: tag.bg }}
                >
                  {tag.emoji} {tag.text}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
