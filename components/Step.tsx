'use client'

import React from 'react'
import { motion } from 'framer-motion'

export function Step({ number, title, children }: { number: number; title: string; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: number * 0.04, ease: [0.22, 1, 0.36, 1] }}
      className="relative pl-12 pb-4 last:pb-0 group"
    >
      {/* Connector line */}
      <div className="absolute left-[18px] top-9 bottom-0 w-px bg-gradient-to-b from-orange-500/30 to-transparent group-last:hidden" />

      {/* Number badge */}
      <div className="absolute left-0 top-0 w-[38px] h-[38px] rounded-xl glass border border-orange-500/25 flex items-center justify-center z-10 group-hover:border-orange-500/60 transition-all duration-200 shadow-sm">
        <span className="text-sm font-black text-gradient">{number}</span>
      </div>

      {/* Card */}
      <div className="glass rounded-xl p-5 border border-transparent group-hover:border-orange-500/10 transition-all duration-200 shadow-sm">
        <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-3 tracking-tight group-hover:text-orange-500 dark:group-hover:text-orange-400 transition-colors">
          {title}
        </h3>
        {/* 
          [&>p]:!mb-1.5   — shrink paragraph gaps from MDX's default giant mb-5
          [&>p]:!mt-0     — no top gap
          [&_pre]:!my-1.5 — tighten code block spacing
          [&_pre]:!text-xs - smaller code text
          [&>strong]:!text-gray-800 — bold labels  
        */}
        <div className="
          text-[0.88rem] text-gray-700 dark:text-slate-300 leading-relaxed
          [&>p]:!mb-1.5 [&>p]:!mt-0
          [&>strong]:block [&>strong]:mt-2 [&>strong]:mb-1 [&>strong]:text-gray-800 [&>strong]:dark:text-slate-200
          [&_pre]:!my-1.5 [&_pre]:!text-xs [&_pre]:!p-3
          [&_pre_code]:!text-xs
        ">
          {children}
        </div>
      </div>
    </motion.div>
  )
}
