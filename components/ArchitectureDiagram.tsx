'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Server, Database, Shield, Play, RotateCcw } from 'lucide-react'

type Mode = 'record' | 'replay'

export function ArchitectureDiagram() {
  const [mode, setMode] = useState<Mode>('record')

  return (
    <div className="my-6 p-6 glass rounded-2xl border border-orange-500/10 overflow-hidden relative">
      {/* Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 via-transparent to-blue-500/5 pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <p className="text-xs font-bold uppercase tracking-widest text-orange-500">
          {mode === 'record' ? '🔴 Recording Mode' : '▶️ Replay Mode'}
        </p>
        <div className="flex items-center gap-1 bg-black/20 rounded-xl p-1">
          {(['record', 'replay'] as Mode[]).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all ${
                mode === m
                  ? 'bg-orange-500 text-white shadow-lg'
                  : 'text-gray-400 dark:text-slate-400 hover:text-white'
              }`}
            >
              {m === 'record' ? <Play className="w-3 h-3" /> : <RotateCcw className="w-3 h-3" />}
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Diagram */}
      <div className="relative flex items-center justify-between gap-2 max-w-lg mx-auto">
        {/* Go App */}
        <div className="flex flex-col items-center gap-2 flex-shrink-0">
          <motion.div
            animate={mode === 'record' ? { boxShadow: ['0 0 0px rgba(96,165,250,0.3)', '0 0 18px rgba(96,165,250,0.6)', '0 0 0px rgba(96,165,250,0.3)'] } : {}}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shadow-lg"
          >
            <Server className="w-7 h-7 text-blue-400" />
          </motion.div>
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-400 uppercase tracking-widest">Go App</span>
        </div>

        {/* Left arrow */}
        <div className="flex-1 flex items-center relative h-8">
          <div className="w-full h-px bg-gradient-to-r from-blue-500/30 to-orange-500/30" />
          <AnimatePresence>
            {mode === 'record' && (
              <motion.div
                key="left-packet"
                animate={{ x: [0, 55], opacity: [0, 1, 1, 0] }}
                transition={{ duration: 1.3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute left-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-blue-400 shadow-[0_0_10px_#60a5fa]"
              />
            )}
          </AnimatePresence>
        </div>

        {/* Keploy */}
        <div className="flex flex-col items-center gap-2 flex-shrink-0 z-10">
          <motion.div
            animate={{
              boxShadow: mode === 'record'
                ? ['0 0 0px rgba(249,115,22,0.2)', '0 0 24px rgba(249,115,22,0.6)', '0 0 0px rgba(249,115,22,0.2)']
                : ['0 0 0px rgba(52,211,153,0.2)', '0 0 24px rgba(52,211,153,0.6)', '0 0 0px rgba(52,211,153,0.2)'],
            }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className={`w-16 h-16 rounded-2xl flex items-center justify-center border shadow-xl transition-all duration-500 ${
              mode === 'record'
                ? 'bg-gradient-to-br from-orange-500 to-amber-500 border-orange-400/30'
                : 'bg-gradient-to-br from-emerald-500 to-teal-500 border-emerald-400/30'
            }`}
          >
            <Shield className="w-8 h-8 text-white" />
          </motion.div>
          <span className="text-[10px] font-bold text-orange-500 uppercase tracking-widest">Keploy</span>
        </div>

        {/* Right arrow */}
        <div className="flex-1 flex items-center relative h-8">
          <div className="w-full h-px bg-gradient-to-r from-orange-500/30 to-emerald-500/30" />
          <AnimatePresence mode="wait">
            {mode === 'record' ? (
              <motion.div
                key="record-right"
                animate={{ x: [60, 0], opacity: [0, 1, 1, 0] }}
                transition={{ duration: 1.3, repeat: Infinity, ease: 'easeInOut', delay: 0.65 }}
                className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]"
              />
            ) : (
              <motion.div
                key="replay-right"
                animate={{ x: [0, 60], opacity: [0, 1, 1, 0] }}
                transition={{ duration: 1.3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute left-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-teal-300 shadow-[0_0_10px_#5eead4]"
              />
            )}
          </AnimatePresence>
        </div>

        {/* Postgres / YAML */}
        <div className="flex flex-col items-center gap-2 flex-shrink-0">
          <motion.div
            animate={mode === 'replay' ? { boxShadow: ['0 0 0px rgba(52,211,153,0.3)', '0 0 18px rgba(52,211,153,0.6)', '0 0 0px rgba(52,211,153,0.3)'] } : {}}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shadow-lg"
          >
            <Database className="w-7 h-7 text-emerald-400" />
          </motion.div>
          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-400 uppercase tracking-widest">
            {mode === 'record' ? 'Postgres' : 'YAML Store'}
          </span>
        </div>
      </div>

      {/* Legend */}
      <div className="flex justify-center gap-6 mt-6">
        <span className="text-xs text-slate-400 dark:text-slate-400 flex items-center gap-1.5">
          <span className="inline-block w-2 h-2 rounded-full bg-blue-400" />
          {mode === 'record' ? 'Intercepts real DB calls' : 'Replays from YAML mocks'}
        </span>
        <span className="text-xs text-slate-400 dark:text-slate-400 flex items-center gap-1.5">
          <span className={`inline-block w-2 h-2 rounded-full ${mode === 'record' ? 'bg-emerald-400' : 'bg-teal-300'}`} />
          {mode === 'record' ? 'Serialises responses' : 'No live DB needed'}
        </span>
      </div>

      {/* Description */}
      <AnimatePresence mode="wait">
        <motion.p
          key={mode}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          className="text-center text-xs text-slate-400 dark:text-slate-300 mt-4 max-w-sm mx-auto"
        >
          {mode === 'record'
            ? 'Keploy intercepts outgoing socket calls via eBPF — zero code changes required.'
            : 'During test replay, Keploy serves stored YAML responses — Postgres never starts.'}
        </motion.p>
      </AnimatePresence>
    </div>
  )
}
