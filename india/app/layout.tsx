import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Incredible India Hub | Discover the Soul of India",
  description: "From timeless heritage to modern growth — explore everything India offers in one place.",
};

import Navbar from "@/components/Navbar";
import FloatingAssistant from "@/components/FloatingAssistant";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={outfit.className}>
        <Navbar />
        {children}
        <FloatingAssistant />
      </body>
    </html>
  );
}
