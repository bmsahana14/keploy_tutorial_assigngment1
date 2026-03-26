'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Settings, Database, Zap, TerminalSquare, GitCommit, Server } from 'lucide-react'

const icons = [Settings, Database, Zap, TerminalSquare, GitCommit, Server]

export function StepContainer({
  number,
  title,
  children,
}: {
  number: number
  title: string
  children: React.ReactNode
}) {
  const Icon = icons[number - 1] || Settings

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay: 0.05 * number }}
      className="relative pl-14 pb-10 last:pb-0 group"
    >
      {/* Vertical connector */}
      <div className="absolute left-[22px] top-12 bottom-0 w-px bg-gradient-to-b from-orange-500/30 via-orange-500/10 to-transparent group-last:hidden" />

      {/* Icon badge */}
      <div className="absolute left-0 top-0 w-[46px] h-[46px] rounded-2xl bg-[#080c14] border border-orange-500/20 flex items-center justify-center shadow-xl group-hover:border-orange-500/50 group-hover:shadow-orange-500/10 transition-all duration-300">
        <Icon className="w-5 h-5 text-orange-400" />
        {/* Step number bubble */}
        <div className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center text-[10px] font-black text-white shadow-lg">
          {number}
        </div>
      </div>

      {/* Content */}
      <div className="pt-1">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight group-hover:text-orange-500 transition-colors duration-200">
          {title}
        </h3>
        <div className="[&>p]:!mb-3 [&>pre]:!my-3 text-slate-600 dark:text-slate-200 space-y-1">
          {children}
        </div>
      </div>
    </motion.div>
  )
}
