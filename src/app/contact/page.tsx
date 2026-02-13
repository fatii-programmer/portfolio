"use client";

import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BackToTop from "@/components/ui/BackToTop";

export default function ContactPage() {
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const validateForm = () => {
    let isValid = true;
    const newErrors = { name: "", email: "", message: "" };

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name 💕";
      isValid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email 💕";
      isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email 💕";
      isValid = false;
    }

    if (!formData.message.trim()) {
      newErrors.message = "Please enter your message 💕";
      isValid = false;
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message should be at least 10 characters 💕";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);
    setErrorMessage("");

    // EmailJS configuration from environment variables
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    try {

      // Check if environment variables are set properly
      if (!serviceId || !templateId || !publicKey ||
          serviceId.includes('xxxxxxx') || serviceId.includes('your_') ||
          templateId.includes('xxxxxxx') || templateId.includes('your_') ||
          publicKey.includes('xxxxxx') || publicKey.includes('your_')) {
        throw new Error("EmailJS is not configured yet. Please open .env.local and add your real EmailJS credentials from emailjs.com");
      }

      // Send email using EmailJS
      const result = await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formData.message,
          to_email: "designerfatii@gmail.com",
        },
        publicKey
      );

      if (result.status === 200) {
        setSubmitStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        throw new Error("Failed to send message");
      }
    } catch (error: unknown) {
      console.error("EmailJS Error:", error);

      // Log detailed info for debugging
      if (typeof error === "object" && error !== null) {
        console.error("EmailJS Error Details:", JSON.stringify(error, null, 2));
      }
      console.log("Service ID used:", serviceId ? serviceId.slice(0, 10) + "..." : "MISSING");
      console.log("Template ID used:", templateId ? templateId.slice(0, 10) + "..." : "MISSING");
      console.log("Public Key used:", publicKey ? publicKey.slice(0, 6) + "..." : "MISSING");

      setSubmitStatus("error");

      let message = "Something went wrong. Please try again or email me directly.";
      if (error instanceof Error) {
        message = error.message;
      } else if (typeof error === "object" && error !== null && "text" in error) {
        message = String((error as { text: string }).text);
      }
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const resetForm = () => {
    setSubmitStatus("idle");
    setErrorMessage("");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <>
      <Navbar />
      <main className="pt-24 pb-16">
        {/* Header */}
        <section className="px-4 sm:px-6 mb-12">
          <div className="max-w-6xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-[var(--foreground)] mb-4 animate-fade-in-up">
              Let&apos;s Connect! 💌
            </h1>
            <p className="text-[var(--muted)] text-lg max-w-xl mx-auto animate-fade-in-up delay-100">
              Have a project in mind? I&apos;d love to hear from you! 💖
            </p>
          </div>
        </section>

        {/* Contact Form */}
        <section className="px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
              {/* Form */}
              <div className="lg:col-span-3">
                <div className="bg-[var(--card)] rounded-3xl p-8 shadow-lg border border-[var(--border)] animate-slide-in-left">
                  {submitStatus === "success" ? (
                    <div className="text-center py-12">
                      <div className="text-6xl mb-4">🎉</div>
                      <h2 className="text-2xl font-bold text-[var(--foreground)] mb-2">
                        Thank You!
                      </h2>
                      <p className="text-[var(--muted)] mb-6">
                        Your message has been sent successfully! I&apos;ll get back to you within 24 hours! 💕
                      </p>
                      <button
                        onClick={resetForm}
                        className="bg-[var(--pink)] hover:bg-[var(--pink-dark)] text-[#2d2d2d] px-6 py-3 rounded-full font-medium transition-all hover:scale-105"
                      >
                        Send Another Message
                      </button>
                    </div>
                  ) : submitStatus === "error" ? (
                    <div className="text-center py-12">
                      <div className="text-6xl mb-4">😔</div>
                      <h2 className="text-2xl font-bold text-[var(--foreground)] mb-2">
                        Oops!
                      </h2>
                      <p className="text-[var(--muted)] mb-4">
                        {errorMessage}
                      </p>
                      <p className="text-[var(--muted)] mb-6 text-sm">
                        You can also email me directly at{" "}
                        <a
                          href="mailto:designerfatii@gmail.com"
                          className="text-[var(--purple-dark)] hover:text-[var(--pink-dark)] underline"
                        >
                          designerfatii@gmail.com
                        </a>
                      </p>
                      <button
                        onClick={resetForm}
                        className="bg-[var(--pink)] hover:bg-[var(--pink-dark)] text-[#2d2d2d] px-6 py-3 rounded-full font-medium transition-all hover:scale-105"
                      >
                        Try Again
                      </button>
                    </div>
                  ) : (
                    <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                      {/* Name */}
                      <div>
                        <label className="block text-sm font-medium text-[var(--foreground)] mb-2">
                          Your Name ✨
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="What should I call you?"
                          className={`w-full px-5 py-4 rounded-2xl bg-[var(--background)] border ${
                            errors.name ? "border-red-400" : "border-[var(--border)]"
                          } focus:border-[var(--pink)] focus:outline-none focus:ring-2 focus:ring-[var(--pink)]/20 transition-all text-[var(--foreground)] placeholder:text-[var(--muted)]`}
                        />
                        {errors.name && (
                          <p className="text-red-400 text-sm mt-1">{errors.name}</p>
                        )}
                      </div>

                      {/* Email */}
                      <div>
                        <label className="block text-sm font-medium text-[var(--foreground)] mb-2">
                          Your Email 📧
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="your@email.com"
                          className={`w-full px-5 py-4 rounded-2xl bg-[var(--background)] border ${
                            errors.email ? "border-red-400" : "border-[var(--border)]"
                          } focus:border-[var(--pink)] focus:outline-none focus:ring-2 focus:ring-[var(--pink)]/20 transition-all text-[var(--foreground)] placeholder:text-[var(--muted)]`}
                        />
                        {errors.email && (
                          <p className="text-red-400 text-sm mt-1">{errors.email}</p>
                        )}
                      </div>

                      {/* Message */}
                      <div>
                        <label className="block text-sm font-medium text-[var(--foreground)] mb-2">
                          Your Message 💬
                        </label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Tell me about your project..."
                          rows={5}
                          className={`w-full px-5 py-4 rounded-2xl bg-[var(--background)] border ${
                            errors.message ? "border-red-400" : "border-[var(--border)]"
                          } focus:border-[var(--pink)] focus:outline-none focus:ring-2 focus:ring-[var(--pink)]/20 transition-all resize-none text-[var(--foreground)] placeholder:text-[var(--muted)]`}
                        />
                        {errors.message && (
                          <p className="text-red-400 text-sm mt-1">{errors.message}</p>
                        )}
                      </div>

                      {/* Submit */}
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-[var(--pink)] hover:bg-[var(--pink-dark)] text-[#2d2d2d] py-4 rounded-2xl font-semibold transition-all hover:scale-[1.02] hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg"
                      >
                        {isSubmitting ? (
                          <span className="flex items-center justify-center gap-2">
                            <svg
                              className="animate-spin h-5 w-5"
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 24 24"
                            >
                              <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                              />
                              <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                              />
                            </svg>
                            Sending...
                          </span>
                        ) : (
                          <span>Send Message 💌</span>
                        )}
                      </button>
                    </form>
                  )}
                </div>
              </div>

              {/* Contact Info */}
              <div className="lg:col-span-2 space-y-6 animate-slide-in-right">
                {/* Email Card */}
                <div className="bg-[var(--card)] rounded-3xl p-6 shadow-lg border border-[var(--border)] hover:shadow-xl hover:-translate-y-1 transition-all">
                  <div className="w-14 h-14 bg-[var(--pink)] rounded-2xl flex items-center justify-center text-2xl mb-4">
                    📧
                  </div>
                  <h3 className="font-bold text-[var(--foreground)] mb-1">
                    Email Me
                  </h3>
                  <a
                    href="mailto:designerfatii@gmail.com"
                    className="text-[var(--purple-dark)] hover:text-[var(--pink-dark)] transition-colors text-sm"
                  >
                    designerfatii@gmail.com
                  </a>
                </div>

                {/* Response Time */}
                <div className="bg-[var(--card)] rounded-3xl p-6 shadow-lg border border-[var(--border)] hover:shadow-xl hover:-translate-y-1 transition-all">
                  <div className="w-14 h-14 bg-[var(--blue)] rounded-2xl flex items-center justify-center text-2xl mb-4">
                    ⚡
                  </div>
                  <h3 className="font-bold text-[var(--foreground)] mb-1">
                    Fast Response
                  </h3>
                  <p className="text-[var(--muted)] text-sm">
                    I reply within 24 hours!
                  </p>
                </div>

                {/* Location */}
                <div className="bg-[var(--card)] rounded-3xl p-6 shadow-lg border border-[var(--border)] hover:shadow-xl hover:-translate-y-1 transition-all">
                  <div className="w-14 h-14 bg-[var(--mint)] rounded-2xl flex items-center justify-center text-2xl mb-4">
                    🌍
                  </div>
                  <h3 className="font-bold text-[var(--foreground)] mb-1">
                    Available Worldwide
                  </h3>
                  <p className="text-[var(--muted)] text-sm">
                    Working remotely
                  </p>
                </div>

                {/* Fiverr */}
                <div className="bg-gradient-to-br from-[var(--pink)] to-[var(--purple)] rounded-3xl p-6 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-2xl mb-4">
                    💚
                  </div>
                  <h3 className="font-bold text-[#2d2d2d] mb-1">
                    Find me on Fiverr!
                  </h3>
                  <p className="text-[#2d2d2d]/80 text-sm">
                    Check out my gigs and reviews
                  </p>
                </div>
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
