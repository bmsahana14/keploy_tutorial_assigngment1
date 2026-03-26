import type { MDXComponents } from 'mdx/types'
import { Callout } from './components/Callout'
import { Step } from './components/Step'
import { Timeline } from './components/Timeline'
import { Features } from './components/Features'
import { ArchitectureDiagram } from './components/ArchitectureDiagram'
import { Terminal } from './components/Terminal'
import { StatusBadge } from './components/StatusBadge'
import { QuickstartSteps } from './components/QuickstartSteps'
import { StepContainer } from './components/StepContainer'
import { HeroStats } from './components/HeroStats'
import { ComparisonTable } from './components/ComparisonTable'
import { Github, ExternalLink, MessageSquare } from 'lucide-react'

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
    Terminal,
    StatusBadge,
    ArchitectureDiagram,
    Features,
    QuickstartSteps,
    StepContainer,
    HeroStats,
    ComparisonTable,
    Timeline,
    Step,
    Callout,
    Github,
    ExternalLink,
    MessageSquare,

    /* ── Typography ── */
    h1: ({ children }) => (
      <h1 className="text-4xl sm:text-5xl font-black tracking-tight mb-4 leading-[1.1] text-gray-900 dark:text-white">
        <span className="text-gradient">{children}</span>
      </h1>
    ),
    h2: ({ children }) => (
      <h2 className="flex items-center gap-2.5 text-xl sm:text-2xl font-bold mt-10 mb-3 text-gray-900 dark:text-white tracking-tight">
        <span className="inline-block w-1 h-6 rounded-full bg-gradient-to-b from-orange-500 to-amber-400 flex-shrink-0" />
        <span className="text-gray-900 dark:text-white">{children}</span>
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-sm font-bold mt-5 mb-2 text-orange-600 dark:text-orange-400 tracking-tight uppercase">
        <span className="text-orange-600 dark:text-orange-400">{children}</span>
      </h3>
    ),
    p: ({ children }) => (
      <p className="mb-2 text-gray-700 dark:text-slate-100 leading-relaxed text-[0.955rem]">{children}</p>
    ),
    ul: ({ children }) => (
      <ul className="mb-3 space-y-1 text-gray-700 dark:text-slate-100 text-[0.955rem]">{children}</ul>
    ),
    ol: ({ children }) => (
      <ol className="mb-3 space-y-1 text-gray-700 dark:text-slate-100 text-[0.955rem] list-decimal list-outside ml-5">{children}</ol>
    ),
    li: ({ children }) => (
      <li className="flex items-start gap-2 pl-1 leading-relaxed text-gray-700 dark:text-slate-100">
        <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-orange-500 flex-shrink-0" />
        <span>{children}</span>
      </li>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-orange-500 pl-5 py-1 my-6 text-gray-600 dark:text-slate-200 bg-orange-500/5 rounded-r-xl italic text-sm">
        {children}
      </blockquote>
    ),
    table: ({ children }) => (
      <div className="my-8 overflow-x-auto rounded-2xl border border-gray-200 dark:border-white/10 shadow-md">
        <table className="w-full text-sm text-left">{children}</table>
      </div>
    ),
    thead: ({ children }) => (
      <thead className="bg-orange-500/5 border-b border-gray-200 dark:border-white/10 text-orange-600 dark:text-orange-400 text-xs font-bold uppercase tracking-widest">
        {children}
      </thead>
    ),
    tr: ({ children }) => (
      <tr className="border-b border-gray-100 dark:border-white/5 hover:bg-orange-500/5 transition-colors">{children}</tr>
    ),
    th: ({ children }) => <th className="px-5 py-3">{children}</th>,
    td: ({ children }) => (
      <td className="px-5 py-3 text-gray-700 dark:text-slate-100 font-medium">{children}</td>
    ),
    hr: () => (
      <div className="my-12 flex items-center gap-4">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent via-gray-200 dark:via-white/10 to-transparent" />
      </div>
    ),
  }
}
