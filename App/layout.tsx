import "./globals.css";
import type { Metadata } from "next";
import { name, role } from "./content";
export const metadata: Metadata = {
  title: `${name} | ${role}`,
  description: "Specialized Bark.com lead generation and targeted US market research for web design, web development, SEO and social media marketing.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><head>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:wght@400;600&family=Manrope:wght@400;600;700&display=swap" />
  </head><body className="bg-navy font-sans text-mist antialiased">{children}</body></html>);
}
