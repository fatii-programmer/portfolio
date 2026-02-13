import { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/ui/BackToTop";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services 💝 | Fatima",
  description:
    "Professional web development services - Frontend Development, Landing Pages, Website Redesign, and more!",
};

const services = [
  {
    title: "Frontend Development",
    description:
      "Beautiful, responsive websites built with Next.js, React, and Tailwind CSS. Clean code, fast performance, and pixel-perfect designs.",
    emoji: "💻",
    color: "var(--pink)",
    features: [
      "Modern React/Next.js",
      "Responsive Design",
      "Clean Code",
      "Fast Performance",
    ],
    price: "Starting at $100",
  },
  {
    title: "Landing Pages",
    description:
      "High-converting landing pages designed to turn visitors into customers. Perfect for product launches and marketing campaigns.",
    emoji: "🎯",
    color: "var(--blue)",
    features: [
      "Conversion Focused",
      "Mobile Optimized",
      "SEO Ready",
      "Fast Loading",
    ],
    price: "Starting at $80",
  },
  {
    title: "Website Redesign",
    description:
      "Give your outdated website a fresh, modern makeover. Improved design, better UX, and enhanced performance.",
    emoji: "✨",
    color: "var(--mint)",
    features: [
      "Modern Design",
      "Improved UX",
      "Better Performance",
      "Mobile Friendly",
    ],
    price: "Starting at $120",
  },
  {
    title: "PSD/Figma to Code",
    description:
      "Pixel-perfect conversion of your design files into fully responsive, production-ready code.",
    emoji: "🎨",
    color: "var(--purple)",
    features: [
      "Pixel Perfect",
      "Responsive",
      "Cross-Browser",
      "Clean Code",
    ],
    price: "Starting at $60",
  },
];

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16">
        {/* Header */}
        <section className="px-4 sm:px-6 mb-16">
          <div className="max-w-6xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-[var(--foreground)] mb-4 animate-fade-in-up">
              My Services 💝
            </h1>
            <p className="text-[var(--muted)] text-lg max-w-xl mx-auto animate-fade-in-up delay-100">
              Professional web development services tailored to your needs!
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="px-4 sm:px-6 mb-16">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <div
                  key={service.title}
                  className="group bg-[var(--card)] rounded-3xl p-8 shadow-lg border border-[var(--border)] hover:shadow-2xl hover:-translate-y-2 transition-all animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-lg group-hover:scale-110 transition-transform"
                      style={{ backgroundColor: service.color }}
                    >
                      {service.emoji}
                    </div>
                    <span
                      className="px-4 py-2 rounded-full text-sm font-semibold"
                      style={{ backgroundColor: service.color, color: "#2d2d2d" }}
                    >
                      {service.price}
                    </span>
                  </div>

                  {/* Content */}
                  <h2 className="text-xl font-bold text-[var(--foreground)] mb-3">
                    {service.title}
                  </h2>
                  <p className="text-[var(--muted)] mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-2">
                    {service.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-2 text-sm text-[var(--muted)]"
                      >
                        <span style={{ color: service.color }}>✓</span>
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="px-4 sm:px-6 mb-16">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-[var(--foreground)] mb-4">
                How I Work 🎀
              </h2>
              <p className="text-[var(--muted)]">Simple and smooth process!</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                { step: "01", title: "Chat", emoji: "💬", desc: "Tell me about your project" },
                { step: "02", title: "Plan", emoji: "📋", desc: "I create a detailed plan" },
                { step: "03", title: "Build", emoji: "💻", desc: "I bring your vision to life" },
                { step: "04", title: "Launch", emoji: "🚀", desc: "Your website goes live!" },
              ].map((item, index) => (
                <div
                  key={item.step}
                  className="text-center animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-20 h-20 mx-auto mb-4 bg-[var(--card)] rounded-full flex items-center justify-center text-4xl shadow-lg border border-[var(--border)]">
                    {item.emoji}
                  </div>
                  <span className="text-[var(--pink)] font-bold text-sm">
                    Step {item.step}
                  </span>
                  <h3 className="font-bold text-[var(--foreground)] mt-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--muted)] mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-4 sm:px-6">
          <div className="max-w-3xl mx-auto">
            <div className="gradient-animated rounded-3xl p-10 text-center shadow-2xl">
              <h2 className="text-3xl font-bold text-[#2d2d2d] mb-4">
                Ready to Start? 🌟
              </h2>
              <p className="text-[#2d2d2d]/80 mb-8 max-w-md mx-auto">
                Let&apos;s discuss your project and create something amazing together!
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-white text-[#2d2d2d] px-8 py-4 rounded-full font-semibold transition-all hover:scale-105 shadow-lg"
              >
                Get a Quote 💌
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
