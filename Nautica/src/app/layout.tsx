import type { Metadata } from "next"
import { Manrope } from "next/font/google"

import { ThemeProvider, themeInitScript } from "@/components/providers/ThemeProvider"
import { ToastProvider } from "@/components/ui/toast"

import "./globals.css"

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", weight: ["400", "500", "600", "700", "800"] })

export const metadata: Metadata = {
  title: "Nautica",
  description: "Nautica — template dashboard admin Next.js, modern & biru elektrik. By 7Smarts.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={manrope.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <ThemeProvider>
          <ToastProvider>{children}</ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
