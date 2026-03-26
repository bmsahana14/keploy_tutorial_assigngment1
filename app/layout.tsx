import React from 'react'
import type { Metadata } from 'next'
import { Outfit } from 'next/font/google'
import './globals.css'
import { Github, ExternalLink } from 'lucide-react'
import { ThemeProvider } from '../components/Providers'
import { ThemeToggle } from '../components/ThemeToggle'

const font = Outfit({ subsets: ['latin'], weight: ['400','500','600','700','800','900'] })

export const metadata: Metadata = {
  title: 'Keploy Quickstart — Automated API Testing with Go + Echo + Postgres',
  description: 'Zero-code, production-grade API test generation using Keploy. Learn how to record, replay, and validate your Go application with eBPF-powered test automation.',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${font.className} relative min-h-screen`} style={{ background: 'var(--bg)', color: 'var(--fg)' }}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          {/* Animated BG Mesh */}
          <div className="mesh-bg" />

          {/* ── Nav ────────────────────────────── */}
          <header className="sticky top-4 z-50 mx-auto max-w-5xl px-4">
            <nav className="glass rounded-2xl px-5 py-3 flex items-center justify-between border border-black/10 dark:border-white/[0.08] shadow-xl backdrop-blur-2xl">
              {/* Brand */}
              <a href="/" className="flex items-center gap-2.5 group no-underline">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-md flex-shrink-0">
                  <span className="text-white text-xs font-black">K</span>
                </div>
                <div className="leading-none flex items-baseline gap-0">
                  <span className="font-extrabold text-[1.15rem] tracking-tight text-gray-900 dark:text-white group-hover:text-orange-500 dark:group-hover:text-orange-400 transition-colors">
                    KEPLOY
                  </span>
                  <span className="font-extrabold text-[1.15rem] text-orange-500 tracking-tight ml-1">DOCS</span>
                </div>
                <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-orange-500/15 text-orange-500 border border-orange-500/30 ml-1 tracking-wider">
                  Quickstart
                </span>
              </a>

              {/* Right actions */}
              <div className="flex items-center gap-2">
                <a
                  href="https://keploy.io/docs"
                  target="_blank"
                  className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-gray-600 dark:text-slate-300 hover:text-orange-500 dark:hover:text-orange-400 transition-colors px-3 py-1.5 no-underline"
                >
                  Full Docs <ExternalLink className="w-3 h-3" />
                </a>

                <div className="w-px h-5 bg-gray-200 dark:bg-white/10 mx-1" />

                <a
                  href="https://github.com/keploy/keploy"
                  target="_blank"
                  className="p-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/10 text-gray-600 dark:text-slate-300 hover:text-gray-900 dark:hover:text-white transition-all no-underline"
                  aria-label="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>

                <ThemeToggle />
              </div>
            </nav>
          </header>

          {/* ── Main ───────────────────────────── */}
          <main className="max-w-3xl mx-auto px-5 pt-6 pb-16">
            {children}
          </main>

          {/* ── Footer ─────────────────────────── */}
          <footer className="border-t border-gray-200 dark:border-white/[0.08] mt-8">
            <div className="max-w-5xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-orange-500 flex items-center justify-center">
                  <span className="text-white text-[10px] font-black">K</span>
                </div>
                <span className="text-gray-600 dark:text-slate-300 font-medium">Keploy · Open Source API Testing</span>
              </div>
              <div className="flex items-center gap-5">
                <a href="https://keploy.io" target="_blank" className="text-gray-500 dark:text-slate-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors no-underline flex items-center gap-1">
                  Website <ExternalLink className="w-3 h-3" />
                </a>
                <a href="https://github.com/keploy/keploy" target="_blank" className="text-gray-500 dark:text-slate-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors no-underline flex items-center gap-1">
                  GitHub <ExternalLink className="w-3 h-3" />
                </a>
                <a href="https://discord.gg/keploy" target="_blank" className="text-gray-500 dark:text-slate-400 hover:text-orange-500 dark:hover:text-orange-400 transition-colors no-underline flex items-center gap-1">
                  Discord <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  )
}
