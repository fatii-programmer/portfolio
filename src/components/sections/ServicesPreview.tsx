import Link from "next/link";

const services = [
  {
    title: "Frontend Development",
    description: "Beautiful, responsive websites using Next.js & Tailwind CSS",
    emoji: "💻",
    color: "var(--pink)",
    highlight: "Most Popular",
  },
  {
    title: "Landing Pages",
    description: "High-converting pages that turn visitors into customers",
    emoji: "🎯",
    color: "var(--blue)",
    highlight: null,
  },
  {
    title: "Website Redesign",
    description: "Give your old website a fresh, modern makeover",
    emoji: "✨",
    color: "var(--mint)",
    highlight: null,
  },
  {
    title: "PSD/Figma to Code",
    description: "Pixel-perfect conversion of your designs to code",
    emoji: "🎨",
    color: "var(--purple)",
    highlight: null,
  },
];

export default function ServicesPreview() {
  return (
    <section className="py-20 px-4 sm:px-6 bg-[var(--card)] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-[var(--pink)]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-64 h-64 bg-[var(--blue)]/10 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-[var(--pink)]/20 rounded-full text-sm font-medium text-[var(--pink-dark)] mb-4">
            Services
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--foreground)] mb-4">
            What I Offer 💝
          </h2>
          <p className="text-[var(--muted)] text-lg max-w-xl mx-auto">
            Services that help your business shine online!
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group bg-[var(--background)] rounded-3xl p-6 shadow-lg border border-[var(--border)] hover:shadow-xl hover:-translate-y-2 transition-all animate-fade-in-up relative overflow-hidden"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Highlight badge */}
              {service.highlight && (
                <span className="absolute top-3 right-3 px-2 py-1 bg-[var(--yellow)] rounded-full text-xs font-semibold text-[#2d2d2d]">
                  {service.highlight}
                </span>
              )}

              {/* Background glow on hover */}
              <div
                className="absolute -bottom-10 -right-10 w-32 h-32 rounded-full blur-2xl opacity-0 group-hover:opacity-30 transition-opacity"
                style={{ backgroundColor: service.color }}
              />

              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mb-5 group-hover:scale-110 group-hover:rotate-6 transition-all shadow-md relative z-10"
                style={{ backgroundColor: service.color }}
              >
                {service.emoji}
              </div>
              <h3 className="font-bold text-[var(--foreground)] mb-2 group-hover:text-[var(--purple-dark)] transition-colors relative z-10">
                {service.title}
              </h3>
              <p className="text-[var(--muted)] text-sm leading-relaxed relative z-10">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 bg-[var(--purple)] hover:bg-[var(--purple-dark)] text-[#2d2d2d] px-8 py-4 rounded-full font-semibold transition-all hover:scale-105 shadow-lg"
          >
            View All Services
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
