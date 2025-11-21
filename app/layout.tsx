import './globals.css'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Gearheads Hub',
  description: 'Share your rides, specs, mods, meetups, and connect',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-screen bg-zinc-950 text-zinc-100">
        <nav className="sticky top-0 z-50 backdrop-blur bg-zinc-950/70 border-b border-zinc-800">
          <div className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between">
            <Link href="/" className="font-extrabold tracking-tight text-xl">
              Gearheads <span className="text-primary-400">Hub</span>
            </Link>
            <div className="flex items-center gap-4 text-sm">
              <Link href="/" className="hover:text-primary-300">Feed</Link>
              <Link href="/create" className="hover:text-primary-300">Create</Link>
              <Link href="/meetups" className="hover:text-primary-300">Meetups</Link>
              <Link href="/profile" className="hover:text-primary-300">Profile</Link>
            </div>
          </div>
        </nav>
        <main className="mx-auto max-w-5xl px-4 py-6">
          {children}
        </main>
        <footer className="border-t border-zinc-800 py-6 text-center text-xs text-zinc-400">
          Built for car enthusiasts. No login required. Data stored locally on your device.
        </footer>
      </body>
    </html>
  )
}
