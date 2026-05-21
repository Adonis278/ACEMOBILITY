import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FirebaseAnalytics } from "@/components/FirebaseAnalytics";

const headingFont = Montserrat({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const bodyFont = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ACEMOBILITY | Sports Performance & Mental Performance Coaching",
    template: "%s | ACEMOBILITY",
  },
  description:
    "ACEMOBILITY develops resilient, high-performing athletes through a unified system of strength & conditioning and mental performance coaching.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${headingFont.variable} ${bodyFont.variable} antialiased`}>
        <div className="relative min-h-screen overflow-x-clip bg-[#030507] text-[#FBFBFC]">
          <Navbar />
          <FirebaseAnalytics />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
