import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'HeatHabit — Build habits that stick',
  description:
    'HeatHabit helps you build consistency, track your mood, and stay motivated with streaks, insights, and friendly competition.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="pink" className={poppins.variable}>
      <body className="bg-white font-sans text-ink antialiased">{children}</body>
    </html>
  );
}