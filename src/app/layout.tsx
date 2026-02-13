import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/context/ThemeContext";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Fatima ✿ | Frontend Developer",
  description:
    "Hi! I'm Fatima, a Frontend Developer creating beautiful & functional websites using Next.js and Tailwind CSS. Available for freelance projects!",
  keywords: [
    "Frontend Developer",
    "Web Developer",
    "Next.js Developer",
    "Tailwind CSS",
    "Freelance Developer",
    "Fiverr",
  ],
  authors: [{ name: "Fatima" }],
  creator: "Fatima",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
