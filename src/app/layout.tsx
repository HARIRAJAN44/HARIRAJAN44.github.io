import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import "./studio.css";
import Modes from "@/components/studio/Modes";
import { Header, Footer } from "@/components/SiteFrame";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://harirajan.site/"),
  alternates: { canonical: "/" },
  title: "Hari Rajan N — Python Programmer & Backend Web Developer",
  description:
    "Hari Rajan N — Python Programmer, Backend Web Developer, and B.E. CSE Student (IFET College of Engineering). Building RESTful APIs, full-stack web & mobile apps, and AI/ML systems.",
  keywords: [
    "Hari Rajan N",
    "Python Programmer",
    "Backend Web Developer",
    "React",
    "Django",
    "MySQL",
    "PHP",
    "React Native",
    "Flutter",
    "Deep Learning",
    "IFET College of Engineering",
    "Pondicherry",
  ],
  authors: [{ name: "Hari Rajan N" }],
  openGraph: {
    url: "https://harirajan.site/",
    title: "Hari Rajan N — Python Programmer & Backend Web Developer",
    description:
      "Explore Hari Rajan N’s software projects, from image forensics and Django APIs to tools for tracking coding contests.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
        <Header />
        <Modes />
        {children}
        <Footer />
      </body>
    </html>
  );
}
