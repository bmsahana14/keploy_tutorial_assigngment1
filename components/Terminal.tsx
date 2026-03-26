'use client'

import React, { useState, useEffect, useRef } from 'react'
import { Copy, Check, Circle } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface TerminalProps {
  lines: string[]
  title?: string
}

export function Terminal({ lines, title = 'bash' }: TerminalProps) {
  const [copied, setCopied] = useState(false)
  const [visibleLines, setVisibleLines] = useState(0)
  const [started, setStarted] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  // Start animation when visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true) },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!started) return
    if (visibleLines >= lines.length) return
    const timer = setTimeout(() => setVisibleLines(v => v + 1), 320)
    return () => clearTimeout(timer)
  }, [started, visibleLines, lines.length])

  const copyAll = () => {
    navigator.clipboard.writeText(lines.join('\n'))
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const colorLine = (line: string) => {
    if (line.startsWith('$') || line.startsWith('sudo'))
      return 'text-orange-300 font-semibold'
    if (/PASSED|SUCCESS|✅/.test(line))  return 'text-emerald-400'
    if (/FAIL|ERROR/.test(line))         return 'text-red-400'
    if (/\[info\]/.test(line))           return 'text-sky-300'
    if (/\[warn\]/.test(line))           return 'text-amber-300'
    if (/^Keploy:/.test(line))           return 'text-orange-400'
    if (/^#/.test(line))                 return 'text-gray-500 italic'
    return 'text-gray-200'
  }

  return (
    <div
      ref={ref}
      className="my-7 rounded-2xl overflow-hidden shadow-2xl border border-white/5 bg-[#0d1117]"
      style={{ boxShadow: '0 0 0 1px rgba(249,115,22,.12), 0 24px 48px rgba(0,0,0,.4)' }}
    >
      {/* Title bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#161b22] border-b border-white/[0.06]">
        <div className="flex items-center gap-3">
          {/* Traffic lights */}
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <div className="w-3 h-3 rounded-full bg-[#28c840]" />
          </div>
          {/* Title */}
          <span className="text-[11px] font-semibold tracking-widest uppercase text-gray-500 ml-2">
            {title}
          </span>
        </div>

        {/* Copy button */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={copyAll}
          className="flex items-center gap-1.5 text-[11px] text-gray-400 hover:text-white px-2.5 py-1 rounded-lg hover:bg-white/10 transition-all"
        >
          <AnimatePresence mode="wait">
            {copied ? (
              <motion.span key="ok" initial={{ opacity: 0, scale: .8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-1 text-emerald-400">
                <Check className="w-3.5 h-3.5" /> Copied!
              </motion.span>
            ) : (
              <motion.span key="copy" initial={{ opacity: 0, scale: .8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-1">
                <Copy className="w-3.5 h-3.5" /> Copy
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Lines */}
      <div className="p-5 min-h-[120px] font-mono text-[0.82rem] leading-relaxed overflow-x-auto">
        <AnimatePresence>
          {lines.slice(0, visibleLines).map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className={`flex gap-3 mb-1 ${colorLine(line)}`}
            >
              <span className="select-none text-gray-600 w-4 text-right flex-shrink-0">{i + 1}</span>
              <span className="whitespace-pre-wrap break-all">{line}</span>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Cursor blink */}
        {visibleLines < lines.length && (
          <div className="flex items-center gap-3 mt-1">
            <span className="text-gray-600 w-4 text-right">{visibleLines + 1}</span>
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.6, repeat: Infinity, repeatType: 'reverse' }}
              className="inline-block w-2 h-4 bg-orange-500/70 rounded-sm"
            />
          </div>
        )}
      </div>
    </div>
  )
}
