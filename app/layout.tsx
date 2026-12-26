import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "./components/ThemeProvider";
import StaggeredMenu from "./components/StaggeredMenu";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { SiteGlowCursor } from "./components/SiteGlowCursor";
import { menuItems, socialItems } from "./lib/site";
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
  title: "Solvrex — IT Consulting, Business Enablement & Career Services",
  description:
    "Make good work easier to run. Technology, digital foundations, and hands-on business support from a senior, independent team in India.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Script
          id="theme-init"
          src="/theme-init.js"
          strategy="beforeInteractive"
        />
        <ThemeProvider>
          <SiteGlowCursor />
          <StaggeredMenu
            position="right"
            items={menuItems}
            socialItems={socialItems}
            displaySocials={true}
            displayItemNumbering={true}
            menuButtonColor="#fff"
            openMenuButtonColor="#111113"
            changeMenuColorOnOpen={true}
            colors={["#007cf7", "#ffffff"]}
            logoUrl="/solvrex-logo.svg"
            accentColor="#007cf7"
            isFixed={true}
          />
          <main className="flex-1">{children}</main>
          <ContactSection className="py-12 sm:py-16 lg:py-14" />
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}