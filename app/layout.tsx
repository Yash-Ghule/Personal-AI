import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Personal AI',
  description: 'AI chat with saved conversations and a built-in to-do list',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  )
}
