'use client'

import React, { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Zap, ShieldCheck, GitMerge, Star } from 'lucide-react'

interface StatItem {
  icon: React.ElementType
  value: string
  numericEnd: number
  suffix: string
  label: string
  color: string
  bg: string
}

const stats: StatItem[] = [
  { icon: Star,        value: '16.5k',   numericEnd: 16500, suffix: '+', label: 'GitHub Stars',        color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
  { icon: GitMerge,    value: '2,193',   numericEnd: 2193,  suffix: '',  label: 'Community Forks',     color: 'text-blue-400',   bg: 'bg-blue-400/10'  },
  { icon: ShieldCheck, value: '100%',    numericEnd: 100,   suffix: '%', label: 'Deterministic Tests', color: 'text-emerald-400',bg: 'bg-emerald-400/10'},
  { icon: Zap,         value: '0',       numericEnd: 0,     suffix: '',  label: 'Code Changes Needed', color: 'text-orange-400', bg: 'bg-orange-400/10' },
]

function AnimatedNumber({ end, suffix }: { end: number; suffix: string }) {
  const [val, setVal] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        const duration = 1200
        const startTime = performance.now()
        const tick = (now: number) => {
          const progress = Math.min((now - startTime) / duration, 1)
          const eased = 1 - Math.pow(1 - progress, 3)
          setVal(Math.round(eased * end))
          if (progress < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      }
    }, { threshold: 0.5 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [end])

  return <span ref={ref}>{val}{suffix}</span>
}

export function HeroStats() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-8">
      {stats.map((s, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.08 }}
          whileHover={{ y: -4, scale: 1.02 }}
          className="glass rounded-2xl p-4 flex flex-col items-center text-center gap-2 border border-white/5 hover:border-white/15 transition-all duration-300 cursor-default group"
        >
          <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center group-hover:scale-110 transition-transform`}>
            <s.icon className={`w-5 h-5 ${s.color}`} />
          </div>
          <div className={`text-2xl font-black tracking-tight ${s.color}`}>
            <AnimatedNumber end={s.numericEnd} suffix={s.suffix} />
          </div>
          <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-500 dark:text-slate-300 leading-tight">
            {s.label}
          </p>
        </motion.div>
      ))}
    </div>
  )
}
