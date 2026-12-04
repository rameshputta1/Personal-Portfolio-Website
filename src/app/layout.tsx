import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTopButton from "@/../utils/ScrollToTopButton";
const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Ramesh Putta | Computer Science Student",
  description:
    "Portfolio of Ramesh Putta, a Computer Science student building full-stack web applications.",
  keywords: [
    "Ramesh Putta",
    "Computer Science Student",
    "Full-stack Developer",
    "Web Developer",
    "React Developer",
  ],
  authors: [{ name: "Ramesh Putta" }],
  openGraph: {
    title: "Ramesh Putta | Personal Portfolio",
    description:
      "Computer Science student building full-stack web applications.",
    siteName: "Ramesh Putta Portfolio",
    images: [
      {
        url: "/Website-overview.png",
        width: 1200,
        height: 630,
        alt: "Ramesh Putta Portfolio Overview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ramesh Putta | Computer Science Student",
    description: "Building modern web applications and AI automations.",
    images: ["/Website-overview.png"],
  },
  robots: {
    index: true,
    follow: true,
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        <main className="text-white">{children}</main>
        <ScrollToTopButton />
        <Footer />
      </body>
    </html>
  );
}
