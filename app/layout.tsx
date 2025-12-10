import type React from "react"
import type { Metadata } from "next"
import { JetBrains_Mono } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: "UWINEZA MAMIE | Networks & Cybersecurity Professional",
  description:
    "Professional portfolio of UWINEZA MAMIE, a tech expert specializing in networks, systems, and cybersecurity based in Kigali, Rwanda.",
  openGraph: {
    title: "UWINEZA MAMIE | Networks & Cybersecurity Professional",
    description:
      "Professional portfolio of UWINEZA MAMIE, a tech expert specializing in networks, systems, and cybersecurity based in Kigali, Rwanda.",
    url: "https://uwinezamamie.vercel.app",
    siteName: "UWINEZA MAMIE Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "UWINEZA MAMIE - Networks & Cybersecurity Professional",
      },
    ],
    locale: "en_US",
    type: "website",
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={jetbrainsMono.className}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
