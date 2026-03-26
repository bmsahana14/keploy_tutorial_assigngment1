import React from 'react'
import { Info, AlertCircle, CheckCircle, AlertTriangle, Lightbulb } from 'lucide-react'

type CalloutType = 'info' | 'warning' | 'error' | 'success' | 'tip'

interface CalloutProps {
  children: React.ReactNode
  type?: CalloutType
  title?: string
}

const config: Record<CalloutType, { icon: React.ReactNode; border: string; bg: string; iconBg: string; title: string }> = {
  info: {
    icon: <Info className="w-4 h-4 text-blue-400" />,
    border: 'border-blue-500/25',
    bg: 'bg-blue-500/5',
    iconBg: 'bg-blue-500/10',
    title: 'text-blue-600 dark:text-blue-400',
  },
  warning: {
    icon: <AlertTriangle className="w-4 h-4 text-amber-400" />,
    border: 'border-amber-500/25',
    bg: 'bg-amber-500/5',
    iconBg: 'bg-amber-500/10',
    title: 'text-amber-600 dark:text-amber-400',
  },
  error: {
    icon: <AlertCircle className="w-4 h-4 text-red-400" />,
    border: 'border-red-500/25',
    bg: 'bg-red-500/5',
    iconBg: 'bg-red-500/10',
    title: 'text-red-600 dark:text-red-400',
  },
  success: {
    icon: <CheckCircle className="w-4 h-4 text-emerald-400" />,
    border: 'border-emerald-500/25',
    bg: 'bg-emerald-500/5',
    iconBg: 'bg-emerald-500/10',
    title: 'text-emerald-600 dark:text-emerald-400',
  },
  tip: {
    icon: <Lightbulb className="w-4 h-4 text-orange-400" />,
    border: 'border-orange-500/25',
    bg: 'bg-orange-500/5',
    iconBg: 'bg-orange-500/10',
    title: 'text-orange-600 dark:text-orange-400',
  },
}

export function Callout({ children, type = 'info', title }: CalloutProps) {
  const c = config[type]
  return (
    <div className={`my-7 rounded-2xl border ${c.border} ${c.bg} backdrop-blur-sm overflow-hidden`}>
      <div className="flex gap-4 p-5 items-start">
        <div className={`${c.iconBg} w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5`}>
          {c.icon}
        </div>
        <div className="flex-1 min-w-0">
          {title && (
            <p className={`font-bold text-sm mb-1.5 uppercase tracking-wide ${c.title}`}>{title}</p>
          )}
          <div className="text-gray-700 dark:text-slate-200 text-sm leading-relaxed">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}
