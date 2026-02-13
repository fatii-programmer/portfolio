import Link from "next/link";
import Sparkles from "@/components/ui/Sparkles";

export default function Hero() {
  return (
    <section className="pt-28 pb-20 px-4 sm:px-6 relative overflow-hidden min-h-[90vh] flex items-center">
      {/* Sparkles */}
      <Sparkles />

      {/* Animated Background Blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-[var(--pink)]/30 rounded-full blur-3xl animate-pulse-soft" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-[var(--purple)]/30 rounded-full blur-3xl animate-pulse-soft delay-300" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[var(--blue)]/20 rounded-full blur-3xl animate-pulse-soft delay-500" />
      <div className="absolute top-40 right-20 w-40 h-40 bg-[var(--mint)]/20 rounded-full blur-2xl animate-float" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-[var(--mint)] rounded-full px-5 py-2 mb-8 animate-fade-in-up shadow-lg">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-sm font-medium text-[#2d2d2d]">
              Available for freelance work! 🎉
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-[var(--foreground)] mb-6 leading-tight animate-fade-in-up delay-100">
            Hii, I&apos;m{" "}
            <span className="text-[var(--purple-dark)] inline-block animate-float">Fatima</span>
            <span className="inline-block ml-3 animate-float delay-200">👋</span>
          </h1>

          <p className="text-2xl sm:text-3xl text-[var(--pink-dark)] font-semibold mb-6 animate-fade-in-up delay-200">
            ✨ Frontend Developer ✨
          </p>

          <p className="text-lg text-[var(--muted)] mb-10 leading-relaxed max-w-2xl mx-auto animate-fade-in-up delay-300">
            I create beautiful, responsive, and user-friendly websites that make
            your brand shine! Let&apos;s turn your ideas into something magical 💖
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-16 animate-fade-in-up delay-400">
            <Link
              href="/projects"
              className="group bg-[var(--pink)] hover:bg-[var(--pink-dark)] text-[#2d2d2d] px-8 py-4 rounded-full text-base font-semibold transition-all hover:scale-105 hover:shadow-xl shadow-lg"
            >
              See My Work
              <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">✨</span>
            </Link>
            <Link
              href="/contact"
              className="group bg-[var(--blue)] hover:bg-[var(--blue-dark)] text-[#2d2d2d] px-8 py-4 rounded-full text-base font-semibold transition-all hover:scale-105 hover:shadow-xl shadow-lg"
            >
              Let&apos;s Chat
              <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">💬</span>
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 animate-fade-in-up delay-500">
            {[
              { value: "10+", label: "Projects", color: "var(--pink)" },
              { value: "100%", label: "Happy Clients", color: "var(--blue)" },
              { value: "24h", label: "Response Time", color: "var(--mint)" },
              { value: "∞", label: "Creativity", color: "var(--purple)" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-[var(--card)] rounded-2xl p-5 shadow-lg border border-[var(--border)] hover:scale-105 transition-transform"
              >
                <p
                  className="text-3xl font-bold mb-1"
                  style={{ color: stat.color }}
                >
                  {stat.value}
                </p>
                <p className="text-sm text-[var(--muted)]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
