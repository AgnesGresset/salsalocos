import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { robotsFromEnv } from "@/utils/robots";
import "./globals.css";

const { ROBOTS = "index, follow" } = process.env;

export const metadata: Metadata = {
  title: "salsalocos",
  robots: robotsFromEnv(ROBOTS),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-tertiary text-primary flex min-h-screen flex-col">
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="tedoy"
          enableSystem={false}
        >
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
