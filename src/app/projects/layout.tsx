import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects ✨ | Fatima",
  description:
    "Explore my portfolio of web development projects including portfolio websites, food recipe apps, resume builders, and more!",
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
