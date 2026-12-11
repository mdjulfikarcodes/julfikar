import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";
import { portfolio } from "@/data/portfolio";

const siteDescription =
  "Portfolio of Md Julfikar Ali, a frontend developer building responsive, accessible web experiences with React, Next.js, and Tailwind CSS.";

export const metadata: Metadata = {
  title: {
    default: `${portfolio.name} — ${portfolio.designation}`,
    template: `%s | ${portfolio.name}`,
  },
  description: siteDescription,
  applicationName: `${portfolio.name} Portfolio`,
  authors: [{ name: portfolio.name }],
  keywords: [
    "frontend developer",
    "React developer",
    "Next.js developer",
    "portfolio",
    "Bangladesh",
    portfolio.name,
  ],
  openGraph: {
    type: "website",
    siteName: `${portfolio.name} Portfolio`,
    locale: "en_US",
    title: `${portfolio.name} — ${portfolio.designation}`,
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolio.name} — ${portfolio.designation}`,
    description: siteDescription,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#080b14" },
    { media: "(prefers-color-scheme: light)", color: "#f6f8fc" },
  ],
};

const themeInitScript = `
(() => {
  try {
    const key = "theme";
    const stored = localStorage.getItem(key);
    const preference = stored === "light" || stored === "dark" || stored === "system" ? stored : "system";
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const resolved = preference === "system" ? (systemDark ? "dark" : "light") : preference;
    const root = document.documentElement;
    root.dataset.theme = resolved;
    root.dataset.themePreference = preference;
    root.style.colorScheme = resolved;
  } catch {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <ThemeProvider>
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
