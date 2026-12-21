import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ui/theme-provider";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

const description =
  "Anil Shrestha is a frontend-focused full stack developer building fast, accessible web products with React, Next.js, TypeScript and Node.js.";

export const metadata: Metadata = {
  title: "Anil Shrestha — Full Stack Developer",
  description,
  keywords: [
    "Anil Shrestha",
    "Full Stack Developer",
    "Frontend Developer",
    "React",
    "Next.js",
    "TypeScript",
    "Nepal",
  ],
  authors: [{ name: "Anil Shrestha" }],
  creator: "Anil Shrestha",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Anil Shrestha — Full Stack Developer",
    description,
    siteName: "Anil Shrestha",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anil Shrestha — Full Stack Developer",
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${jetbrains.variable}`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
