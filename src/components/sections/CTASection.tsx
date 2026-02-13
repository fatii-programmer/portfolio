import Link from "next/link";

export default function CTASection() {
  return (
    <section className="py-20 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <div className="gradient-animated rounded-3xl p-10 sm:p-16 text-center shadow-2xl relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-10 left-10 text-4xl opacity-30 animate-float">✨</div>
          <div className="absolute bottom-10 right-10 text-4xl opacity-30 animate-float delay-300">💖</div>
          <div className="absolute top-1/2 right-20 text-3xl opacity-20 animate-float delay-500">🌸</div>

          <h2 className="text-3xl sm:text-4xl font-bold text-[#2d2d2d] mb-4 relative z-10">
            Ready to Start Your Project? 🚀
          </h2>
          <p className="text-[#2d2d2d]/80 text-lg mb-8 max-w-xl mx-auto relative z-10">
            Let&apos;s turn your ideas into a beautiful website that stands out! I&apos;m just a message away.
          </p>

          <div className="flex flex-wrap justify-center gap-4 relative z-10">
            <Link
              href="/contact"
              className="bg-white text-[#2d2d2d] px-8 py-4 rounded-full font-semibold transition-all hover:scale-105 hover:shadow-xl shadow-lg"
            >
              Start a Project 💌
            </Link>
            <Link
              href="/projects"
              className="bg-[#2d2d2d]/20 text-[#2d2d2d] px-8 py-4 rounded-full font-semibold transition-all hover:scale-105 hover:bg-[#2d2d2d]/30 backdrop-blur-sm"
            >
              View My Work ✨
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-6 text-[#2d2d2d]/70 text-sm relative z-10">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Available Now
            </span>
            <span>⚡ Fast Response</span>
            <span>💯 Satisfaction Guaranteed</span>
          </div>
        </div>
      </div>
    </section>
  );
}
