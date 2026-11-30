import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Fredoka, Caveat } from "next/font/google";
import { birthdayConfig } from "@/config/birthday";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const fredoka = Fredoka({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const caveat = Caveat({
  variable: "--font-handwritten",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: `Happy Birthday, ${birthdayConfig.personName}!`,
  description: birthdayConfig.welcome.subtitle,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${fredoka.variable} ${caveat.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#FFFDF7] text-[#2D232E] selection:bg-[#FFD6E8] selection:text-[#2D232E]">
        {children}
      </body>
    </html>
  );
}
