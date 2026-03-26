'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Zap, Shield, Repeat, Terminal, GitBranch, Layers } from 'lucide-react'

const features = [
  { icon: Zap,       color: 'text-yellow-400', bg: 'bg-yellow-400/10', title: 'Zero-Code Tests',       desc: 'No manual mocking. Record real traffic, get tests automatically.' },
  { icon: Shield,    color: 'text-emerald-400', bg: 'bg-emerald-400/10', title: 'Regression Guard',     desc: 'Replay against every build. Any API drift is caught instantly.' },
  { icon: Layers,    color: 'text-blue-400',    bg: 'bg-blue-400/10',   title: 'Dependency Mocks',     desc: 'PostgreSQL, Redis, gRPC — all mocked from real captured calls.' },
  { icon: Terminal,  color: 'text-purple-400',  bg: 'bg-purple-400/10', title: 'CLI First',             desc: 'One command to record, one to test. Fits any dev workflow.' },
  { icon: GitBranch, color: 'text-orange-400',  bg: 'bg-orange-400/10', title: 'CI/CD Native',          desc: 'YAML files commit to your repo. Tests run in any pipeline.' },
  { icon: Repeat,    color: 'text-pink-400',    bg: 'bg-pink-400/10',   title: 'Deterministic',         desc: 'Same result every environment. No flakiness, no surprises.' },
]

export function Features() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 my-6">
      {features.map((f, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: i * 0.06 }}
          whileHover={{ y: -2 }}
          className="glass p-4 rounded-xl border border-transparent hover:border-white/10 transition-all duration-200 group cursor-default"
        >
          <div className={`${f.bg} w-9 h-9 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-200`}>
            <f.icon className={`w-4 h-4 ${f.color}`} />
          </div>
          <p className={`text-[10px] font-bold uppercase tracking-widest mb-1 ${f.color}`}>{f.title}</p>
          <p className="text-xs text-gray-700 dark:text-slate-200 leading-relaxed">{f.desc}</p>
        </motion.div>
      ))}
    </div>
  )
}
