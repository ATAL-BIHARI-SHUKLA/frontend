import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "AI & Machine Learning Career Masterclass | TechLearns",
  description:
    "Get Career Roadmaps for Freshers & Working Professionals. Live 2-Hour Masterclass by TechLearns — Only ₹49.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} scroll-smooth`}>
      <body className="min-h-dvh bg-[#071324] text-slate-900 antialiased font-sans overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
