'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { X, Check } from 'lucide-react'

const rows = [
  {
    category: '⚡ Effort',
    manual: 'Write & maintain every mock by hand',
    keploy: 'Zero — auto-captured from real traffic',
  },
  {
    category: '🛡️ Reliability',
    manual: 'Estimated / guessed responses',
    keploy: 'Production-grade real data',
  },
  {
    category: '🚀 Speed',
    manual: 'Slow setup & teardown',
    keploy: 'Instant — no live dependencies',
  },
  {
    category: '📦 Coverage',
    manual: 'Only what you anticipate',
    keploy: 'Every real request captured',
  },
  {
    category: '🔁 Maintenance',
    manual: 'Breaks silently on every API change',
    keploy: 'Auto-regenerates on re-record',
  },
]

export function ComparisonTable() {
  return (
    <div className="my-8 rounded-2xl overflow-hidden border border-white/10 dark:border-white/[0.06] shadow-xl">
      {/* Header */}
      <div className="grid grid-cols-[1fr_1fr_1fr] bg-[#0d1117] border-b border-white/[0.08]">
        <div className="px-5 py-3 text-[11px] font-black uppercase tracking-widest text-slate-400">
          Category
        </div>
        <div className="px-5 py-3 text-[11px] font-black uppercase tracking-widest text-red-400 border-l border-white/[0.08] flex items-center gap-1.5">
          <X className="w-3.5 h-3.5" /> Manual Mocking
        </div>
        <div className="px-5 py-3 text-[11px] font-black uppercase tracking-widest text-orange-400 border-l border-white/[0.08] flex items-center gap-1.5">
          <Check className="w-3.5 h-3.5" /> Keploy ✨
        </div>
      </div>

      {/* Rows */}
      {rows.map((row, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, delay: i * 0.07 }}
          className="grid grid-cols-[1fr_1fr_1fr] border-b border-white/[0.04] last:border-0 hover:bg-orange-500/[0.03] transition-colors group bg-white dark:bg-[#080c14]"
        >
          {/* Category */}
          <div className="px-5 py-4 text-sm font-bold text-gray-800 dark:text-slate-100 flex items-center">
            {row.category}
          </div>

          {/* Manual */}
          <div className="px-5 py-4 border-l border-black/[0.05] dark:border-white/[0.05] flex items-start gap-2">
            <span className="mt-0.5 flex-shrink-0 w-4 h-4 rounded-full bg-red-500/10 flex items-center justify-center">
              <X className="w-2.5 h-2.5 text-red-400" />
            </span>
            <span className="text-sm text-gray-600 dark:text-slate-300 leading-snug">
              {row.manual}
            </span>
          </div>

          {/* Keploy */}
          <div className="px-5 py-4 border-l border-black/[0.05] dark:border-white/[0.05] flex items-start gap-2 bg-orange-500/[0.02] group-hover:bg-orange-500/[0.05] transition-colors">
            <span className="mt-0.5 flex-shrink-0 w-4 h-4 rounded-full bg-emerald-500/10 flex items-center justify-center">
              <Check className="w-2.5 h-2.5 text-emerald-400" />
            </span>
            <span className="text-sm font-semibold text-gray-900 dark:text-slate-100 leading-snug">
              {row.keploy}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
