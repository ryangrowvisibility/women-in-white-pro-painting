import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import { DM_Sans } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  variable: "--font-dm",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Women In White Pro Painting | Southern Ontario Interior Painter",
  description:
    "Julia at Women In White Pro Painting delivers precision interior painting, expert drywall repair, and flawless finishes across southern Ontario. 5 stars, every time.",
  openGraph: {
    title: "Women In White Pro Painting | Southern Ontario Interior Painter",
    description:
      "Female-owned interior painting and drywall repair. Julia is known for meticulous detail, drywall skill, and always arriving on time. Call (289) 937-1437.",
    images: [
      {
        url: "https://www.facebook.com/womeninwhitepainting/",
        width: 1200,
        height: 630,
        alt: "Women In White Pro Painting by Julia",
      },
    ],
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
      className={`${nunito.variable} ${dmSans.variable} antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
