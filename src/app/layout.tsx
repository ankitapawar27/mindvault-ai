import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "MindVault AI — Your Knowledge, Connected",
    template: "%s | MindVault AI",
  },

  description:
    "Transform your documents into an intelligent knowledge workspace. Chat with PDFs, discover connections, generate flashcards and explore knowledge using AI-powered semantic search.",

  keywords: [
    "MindVault AI",
    "Artificial Intelligence",
    "RAG",
    "Knowledge Management",
    "PDF Chat",
    "Semantic Search",
    "AI Assistant",
    "Knowledge Graph",
    "Generative AI",
  ],

  authors: [
    {
      name: "Ankita Pawar",
    },
  ],

  applicationName: "MindVault AI",

  openGraph: {
    title: "MindVault AI — Your Knowledge, Connected",
    description:
      "Organize your knowledge and discover intelligent connections across your documents.",
    type: "website",
    siteName: "MindVault AI",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`
          ${GeistSans.variable}
          ${GeistMono.variable}
          min-h-screen
          bg-background
          text-foreground
          antialiased
        `}
      >
        {children}
      </body>
    </html>
  );
}