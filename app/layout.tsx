import type React from "react"
import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Máy hút chân không JIDOSA JD3400",
  description:
    "Máy hút chân không thực phẩm gia đình JIDOSA JD3400 - Bảo quản thực phẩm tươi ngon lâu hơn với công nghệ hút chân không hiện đại",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="vi">
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
