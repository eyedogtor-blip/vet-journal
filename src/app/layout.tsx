import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "[ Journal Name ] — AI-First Peer-Reviewed Veterinary Journal",
    template: "%s | [ Journal Name ]",
  },
  description:
    "An AI-first peer-reviewed journal advancing veterinary science through operational excellence and unwavering scientific rigor.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "[ Journal Name ]",
    title: "[ Journal Name ] — AI-First Peer-Reviewed Veterinary Journal",
    description:
      "An AI-first peer-reviewed journal advancing veterinary science through operational excellence and unwavering scientific rigor.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${cormorant.variable} ${dmSans.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
