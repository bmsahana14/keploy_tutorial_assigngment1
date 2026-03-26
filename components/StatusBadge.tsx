'use client'

import React from 'react'
import { CheckCircle2, Zap, ShieldCheck } from 'lucide-react'
import { motion } from 'framer-motion'

interface StatusBadgeProps {
  type: 'success' | 'speed' | 'coverage'
  label: string
  value: string
}

export function StatusBadge({ type, label, value }: StatusBadgeProps) {
  const config = {
    success: { icon: CheckCircle2, color: 'text-green-500', bg: 'bg-green-500/10' },
    speed: { icon: Zap, color: 'text-orange-500', bg: 'bg-orange-500/10' },
    coverage: { icon: ShieldCheck, color: 'text-blue-500', bg: 'bg-blue-500/10' },
  }

  const { icon: Icon, color, bg } = config[type]

  return (
    <motion.div 
      whileHover={{ y: -5, scale: 1.02 }}
      className={`glass p-6 rounded-3xl border border-white/10 flex items-center gap-5 min-w-[200px] flex-1 shadow-xl relative overflow-hidden group`}
    >
      <div className={`absolute inset-0 bg-gradient-to-tr from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity`} />
      <div className={`w-12 h-12 rounded-2xl ${bg} flex items-center justify-center`}>
        <Icon className={`w-6 h-6 ${color}`} />
      </div>
      <div>
        <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{label}</div>
        <div className="text-2xl font-black text-gray-900 dark:text-white">{value}</div>
      </div>
    </motion.div>
  )
}
