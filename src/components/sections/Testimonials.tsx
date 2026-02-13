const testimonials = [
  {
    name: "Sarah M.",
    role: "Small Business Owner",
    content:
      "Fatima created an amazing website for my bakery! She understood exactly what I wanted and delivered beyond my expectations. Highly recommend!",
    avatar: "👩",
    color: "var(--pink)",
    rating: 5,
    highlight: "Beyond expectations!",
  },
  {
    name: "John D.",
    role: "Startup Founder",
    content:
      "Professional, creative, and incredibly responsive. Fatima turned our idea into a beautiful landing page that converts. Will definitely work with her again!",
    avatar: "👨",
    color: "var(--blue)",
    rating: 5,
    highlight: "Converts visitors!",
  },
  {
    name: "Emily R.",
    role: "Freelance Designer",
    content:
      "Fatima perfectly converted my Figma designs into a pixel-perfect website. Great communication throughout the project. A pleasure to work with!",
    avatar: "👩‍🎨",
    color: "var(--purple)",
    rating: 5,
    highlight: "Pixel-perfect!",
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-[var(--foreground)] mb-4">
            Kind Words 💕
          </h2>
          <p className="text-[var(--muted)] text-lg max-w-xl mx-auto">
            What my clients say about working with me!
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className="group bg-[var(--card)] rounded-3xl p-8 shadow-lg border border-[var(--border)] hover:shadow-xl hover:-translate-y-1 transition-all animate-fade-in-up relative overflow-hidden"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Background decoration */}
              <div
                className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-20 group-hover:opacity-30 transition-opacity"
                style={{ backgroundColor: testimonial.color }}
              />

              {/* Highlight badge */}
              <div
                className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4"
                style={{ backgroundColor: testimonial.color, color: "#2d2d2d" }}
              >
                {testimonial.highlight}
              </div>

              {/* Quote Icon */}
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-4 shadow-md"
                style={{ backgroundColor: testimonial.color }}
              >
                ❝
              </div>

              {/* Content */}
              <p className="text-[var(--foreground)] leading-relaxed mb-6 relative z-10">
                &ldquo;{testimonial.content}&rdquo;
              </p>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <span key={i} className="text-[var(--yellow)] text-lg">★</span>
                ))}
              </div>

              {/* Author */}
              <div className="flex items-center gap-4 pt-4 border-t border-[var(--border)]">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-2xl shadow-md"
                  style={{ backgroundColor: testimonial.color }}
                >
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-semibold text-[var(--foreground)]">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-[var(--muted)]">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
