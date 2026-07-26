import type { Metadata } from "next";
import { Yatra_One, Work_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/components/AppProvider";

const fontDisplay = Yatra_One({
  weight: "400",
  subsets: ["latin", "devanagari"],
  variable: "--font-display",
  display: "swap",
});

const fontBody = Work_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Chalo Dekhe Bharat! — Interactive Indian Heritage & Tourism Platform",
  description:
    "Explore the Digital Museum of India, interactive photo gallery, AI-powered travel itineraries, and landmark guessing game.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fontDisplay.variable} ${fontBody.variable} ${fontMono.variable}`}>

      <body className="min-h-screen flex flex-col bg-indigoDusk text-marbleIvory font-body antialiased">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}

