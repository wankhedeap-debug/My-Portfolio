import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aditya Wankhede | Data Analyst & Analytics Enthusiast",
  description:
    "Portfolio of Aditya Wankhede — Data Analyst, Power BI Developer, and Computer Science Engineering student. Transforming raw data into actionable insights and data-driven solutions.",
  keywords: [
    "Aditya Wankhede",
    "Data Analyst",
    "Power BI",
    "Python Developer",
    "Portfolio",
    "Data Visualization",
    "SQL",
    "Tableau",
    "Business Intelligence",
  ],
  authors: [{ name: "Aditya Wankhede" }],
  openGraph: {
    title: "Aditya Wankhede | Data Analyst Portfolio",
    description:
      "Transforming raw data into actionable insights. Explore projects, skills, and experience.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aditya Wankhede | Data Analyst Portfolio",
    description:
      "Transforming raw data into actionable insights. Explore projects, skills, and experience.",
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
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-background text-foreground noise-overlay">
        {children}
      </body>
    </html>
  );
}
