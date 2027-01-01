import React from "react"
import type { Metadata } from "next"
import { ThemeProvider } from "@/components/theme-provider"
import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL("https://nikhilkudache.dev"),
  title: "Nikhil Kudache | Software Engineer",
  description:
    "Software Engineer — USC MSCS student with 2.5 years at Deloitte in cloud infrastructure and security automation. Backend, cloud, and systems engineering. Open to Spring 2027 internships and full-time opportunities.",
  openGraph: {
    type: "website",
    url: "https://nikhilkudache.dev",
    siteName: "Nikhil Kudache",
    title: "Nikhil Kudache | Software Engineer",
    description:
      "Software engineer building backend systems, cloud infrastructure, and security automation.",
  },
  twitter: {
    card: "summary",
    title: "Nikhil Kudache | Software Engineer",
    description:
      "Software engineer building backend systems, cloud infrastructure, and security automation.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
