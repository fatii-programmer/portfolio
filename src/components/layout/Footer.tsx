import Link from "next/link";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Projects", href: "/projects" },
  { name: "Services", href: "/services" },
  { name: "Contact", href: "/contact" },
];

const socialLinks = [
  { name: "GitHub", href: "#", icon: "🐱" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/fatii-developer-b79856297/", icon: "💼" },
  { name: "Twitter", href: "#", icon: "🐦" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-16 px-4 sm:px-6 bg-[var(--card)] border-t border-[var(--border)]">
      <div className="max-w-6xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div className="text-center md:text-left">
            <Link href="/" className="text-2xl font-bold text-[var(--purple-dark)]">
              Fatima ✿
            </Link>
            <p className="text-[var(--muted)] text-sm mt-3 max-w-xs mx-auto md:mx-0">
              Frontend Developer creating beautiful & functional websites that help businesses shine online ✨
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <h4 className="font-semibold text-[var(--foreground)] mb-4">Quick Links</h4>
            <div className="flex flex-wrap justify-center gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-[var(--muted)] text-sm hover:text-[var(--purple-dark)] transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Social & Contact */}
          <div className="text-center md:text-right">
            <h4 className="font-semibold text-[var(--foreground)] mb-4">Connect</h4>
            <div className="flex justify-center md:justify-end gap-3 mb-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 bg-[var(--border)] rounded-full flex items-center justify-center hover:bg-[var(--pink)] hover:scale-110 transition-all"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
            <a
              href="mailto:designerfatii@gmail.com"
              className="text-[var(--purple-dark)] text-sm hover:text-[var(--pink-dark)] transition-colors"
            >
              💌 designerfatii@gmail.com
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[var(--muted)] text-sm">
            © {currentYear} Fatima • Made with 💕
          </p>
          <p className="text-[var(--muted)] text-sm">
            Built with Next.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
