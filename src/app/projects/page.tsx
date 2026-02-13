"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/ui/BackToTop";
import Link from "next/link";

const categories = ["All", "Frontend", "Full Stack", "Web App"];

const projects = [
  {
    title: "Portfolio Website",
    description:
      "A stunning, responsive portfolio showcasing creative work with smooth animations, dark/light mode, and modern design principles.",
    tech: ["Next.js", "Tailwind CSS", "TypeScript"],
    emoji: "🌸",
    color: "from-[var(--pink)] to-[var(--pink-dark)]",
    category: "Frontend",
    features: ["Responsive", "Animated", "SEO Optimized"],
  },
  {
    title: "Food Recipe Website",
    description:
      "Delicious recipe website with search functionality, category filters, and beautiful food photography that makes cooking fun!",
    tech: ["Next.js", "Tailwind CSS", "API"],
    emoji: "🍰",
    color: "from-[var(--yellow)] to-[#ffc078]",
    category: "Full Stack",
    features: ["Search", "Filters", "API Integration"],
  },
  {
    title: "Resume Builder",
    description:
      "Interactive resume builder with multiple templates, real-time preview, and PDF export functionality for job seekers.",
    tech: ["HTML", "CSS", "TypeScript"],
    emoji: "📝",
    color: "from-[var(--blue)] to-[var(--blue-dark)]",
    category: "Web App",
    features: ["Templates", "PDF Export", "Real-time Preview"],
  },
  {
    title: "Hackathon Project",
    description:
      "Award-winning collaborative project built during a 48-hour hackathon with an amazing team. Focused on solving real problems!",
    tech: ["Next.js", "Tailwind CSS", "Teamwork"],
    emoji: "🚀",
    color: "from-[var(--purple)] to-[var(--purple-dark)]",
    category: "Full Stack",
    features: ["Team Collab", "48hr Build", "Problem Solving"],
  },
];

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16">
        {/* Header */}
        <section className="px-4 sm:px-6 mb-12">
          <div className="max-w-6xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-[var(--foreground)] mb-4 animate-fade-in-up">
              My Projects ✨
            </h1>
            <p className="text-[var(--muted)] text-lg max-w-xl mx-auto animate-fade-in-up delay-100">
              A collection of projects I&apos;ve built with love and creativity! 🌟
            </p>
          </div>
        </section>

        {/* Filter Buttons */}
        <section className="px-4 sm:px-6 mb-12">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-wrap justify-center gap-3 animate-fade-in-up delay-200">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-6 py-3 rounded-full font-medium transition-all hover:scale-105 ${
                    activeFilter === cat
                      ? "bg-[var(--pink)] text-[#2d2d2d] shadow-lg"
                      : "bg-[var(--card)] text-[var(--muted)] border border-[var(--border)] hover:border-[var(--pink)]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredProjects.map((project, index) => (
                <div
                  key={project.title}
                  className="group bg-[var(--card)] rounded-3xl overflow-hidden shadow-lg border border-[var(--border)] hover:shadow-2xl hover:-translate-y-2 transition-all animate-scale-in card-shine"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Project Header */}
                  <div
                    className={`h-48 bg-gradient-to-br ${project.color} flex items-center justify-center relative overflow-hidden`}
                  >
                    {/* Decorative circles */}
                    <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full" />
                    <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-white/10 rounded-full" />

                    <span className="text-8xl group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 drop-shadow-lg">
                      {project.emoji}
                    </span>

                    {/* Category Badge */}
                    <span className="absolute top-4 right-4 px-4 py-1.5 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-[#2d2d2d] shadow-md">
                      {project.category}
                    </span>
                  </div>

                  {/* Project Content */}
                  <div className="p-6">
                    <h2 className="text-xl font-bold text-[var(--foreground)] mb-3 group-hover:text-[var(--purple-dark)] transition-colors">
                      {project.title}
                    </h2>
                    <p className="text-[var(--muted)] text-sm mb-4 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Features */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.features.map((feature) => (
                        <span
                          key={feature}
                          className="text-xs px-3 py-1 bg-[var(--pink)]/20 text-[var(--pink-dark)] rounded-full font-medium"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-[var(--border)]">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs px-3 py-1.5 bg-[var(--background)] border border-[var(--border)] rounded-full text-[var(--muted)] hover:border-[var(--purple)] transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="text-center mt-16">
              <div className="bg-[var(--card)] rounded-3xl p-8 shadow-lg border border-[var(--border)] max-w-xl mx-auto">
                <p className="text-xl font-semibold text-[var(--foreground)] mb-4">
                  Want something similar? 🌸
                </p>
                <p className="text-[var(--muted)] mb-6">
                  Let&apos;s create something amazing together!
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-[var(--pink)] hover:bg-[var(--pink-dark)] text-[#2d2d2d] px-8 py-4 rounded-full font-semibold transition-all hover:scale-105 shadow-lg"
                >
                  Start a Project 💌
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
