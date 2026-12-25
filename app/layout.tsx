import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "./components/ThemeProvider";
import StaggeredMenu from "./components/StaggeredMenu";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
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
  title: "Solvrex — Digital Design & Engineering Agency",
  description:
    "We design, build, and launch websites, products, and brand systems for ambitious teams.",
};

const themeInitScript = `
(function() {
  try {
    var t = localStorage.getItem('solvrex-theme');
    document.documentElement.dataset.theme = (t === 'light' || t === 'dark') ? t : 'dark';
  } catch (e) {
    document.documentElement.dataset.theme = 'dark';
  }
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head />
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Script id="theme-init" strategy="beforeInteractive">
          {themeInitScript}
        </Script>
        <ThemeProvider>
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
