import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Scopic - Weekly Retro & To-Do List',
  description: 'Personal weekly retrospectives and task management',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
