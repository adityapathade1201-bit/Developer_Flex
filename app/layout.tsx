import type { Metadata } from "next";
import "./globals.css";
import { SiteFooter } from "./components/site-footer";
import { ThemeProvider } from "./components/theme-provider";

export const metadata: Metadata = {
  title: "Aditya Pathade — Second-Year Information Technology Engineering Student",
  description:
    "Portfolio of Aditya Pathade, Second-Year B.Tech Information Technology Engineering Student exploring Data Science, AI/ML, and web development.",
  openGraph: {
    title: "Aditya Pathade — Second-Year Information Technology Engineering Student",
    description:
      "Portfolio of Aditya Pathade, Second-Year B.Tech Information Technology Engineering Student exploring Data Science, AI/ML, and web development.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col"><ThemeProvider>{children}<SiteFooter /></ThemeProvider></body>
    </html>
  );
}
