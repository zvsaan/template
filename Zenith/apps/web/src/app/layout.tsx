import type { Metadata, Viewport } from "next"
import { Plus_Jakarta_Sans } from "next/font/google"

import "./globals.css"
import { PreferencesProvider } from "@/components/providers/PreferencesProvider"
import { ConfirmProvider } from "@/components/ui/ConfirmDialog"
import { ToastProvider } from "@/components/ui/Toast"
import { APP_CONFIG } from "@/lib/app-config"

/** Dijalankan sebelum render agar tema gelap tidak berkedip saat halaman dibuka. */
const THEME_INIT_SCRIPT = `
(function () {
  try {
    var stored = JSON.parse(localStorage.getItem("zenith-preferences") || "null");
    var theme = stored && stored.theme === "dark" ? "dark"
      : stored && stored.theme === "light" ? "light"
      : (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    if (theme === "dark") document.documentElement.classList.add("dark");
  } catch (e) {}
})();
`

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700", "800"],
})

export const metadata: Metadata = {
  title: { default: APP_CONFIG.name, template: `%s | ${APP_CONFIG.name}` },
  description: `${APP_CONFIG.name} — ${APP_CONFIG.subTagline}`,
  applicationName: APP_CONFIG.name,
  formatDetection: { telephone: false },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0a2540" },
    { media: "(prefers-color-scheme: dark)", color: "#060b14" },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${plusJakartaSans.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <PreferencesProvider>
          <ToastProvider>
            <ConfirmProvider>{children}</ConfirmProvider>
          </ToastProvider>
        </PreferencesProvider>
      </body>
    </html>
  )
}
