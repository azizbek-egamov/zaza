import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "ZAZA Travel Agency - Dunyoning istalgan burchagiga",
  description:
    "ZAZA Travel Agency bilan dunyoning eng go'zal joylariga sayohat qiling. Eng yaxshi narxlar va professional xizmat.",
  generator: "ardentsoft.uz",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="uz">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
