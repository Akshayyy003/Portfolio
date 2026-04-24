import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import BackgroundEffects from "@/components/BackgroundEffects";
import { LeftRail, RightRail } from "@/components/SideRails";
import ScrollProgress from "@/components/ScrollProgress";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Akshay Shiyani — AI/ML Engineer",
  description:
    "AI/ML Engineer building production-grade LLM systems — RAG pipelines, multi-agent architectures, and LLM observability platforms.",
  keywords: [
    "AI Engineer",
    "ML Engineer",
    "LLM",
    "RAG",
    "Agentic AI",
    "LangGraph",
    "LLMOps",
    "FastAPI",
    "Akshay Shiyani",
  ],
  authors: [{ name: "Akshay Shiyani" }],
  openGraph: {
    title: "Akshay Shiyani — AI/ML Engineer",
    description:
      "Building production-grade AI systems using LLMs, RAG, and multi-agent architectures.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased bg-[#05050a] text-zinc-100">
        <BackgroundEffects />
        <ScrollProgress />
        <LeftRail />
        <RightRail />
        {children}
      </body>
    </html>
  );
}
