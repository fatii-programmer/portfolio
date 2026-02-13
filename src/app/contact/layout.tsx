import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact 💌 | Fatima",
  description:
    "Get in touch with Fatima for your web development projects. Available for freelance work on Fiverr!",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
