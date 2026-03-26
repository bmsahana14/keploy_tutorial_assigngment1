'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Copy, Check, AlertTriangle, Info } from 'lucide-react'

// ── Reusable Code Block ──────────────────────────
function CodeBlock({ code, lang = 'bash' }: { code: string; lang?: string }) {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }
  return (
    <div className="relative my-2 rounded-lg overflow-hidden border border-orange-500/10 bg-[#0d1117] group/code">
      <div className="flex items-center justify-between px-3 py-1 bg-[#161b22] border-b border-white/[0.05]">
        <span className="text-[9px] font-bold uppercase tracking-widest text-gray-500">{lang}</span>
        <button onClick={copy} className="text-[9px] text-gray-500 hover:text-white transition-colors">
          {copied ? <Check className="w-3 h-3 text-emerald-400 inline" /> : <Copy className="w-3 h-3 inline" />}
        </button>
      </div>
      <pre className="p-3 overflow-x-auto !m-0 bg-transparent scrollbar-thin scrollbar-thumb-orange-500/20">
        <code className="text-[0.78rem] font-mono text-slate-300 whitespace-pre">{code}</code>
      </pre>
    </div>
  )
}

// ── Mini Callout ───────────────────────────────
function Note({ type = 'info', children }: { type?: 'info' | 'warning'; children: React.ReactNode }) {
  const isWarn = type === 'warning'
  return (
    <div className={`my-2 flex gap-2 items-start rounded-lg px-3 py-2 text-[0.72rem] border ${isWarn ? 'bg-amber-500/5 border-amber-500/15' : 'bg-blue-500/5 border-blue-500/15'}`}>
      <div className="mt-0.5 flex-shrink-0">
        {isWarn ? <AlertTriangle className="w-3.5 h-3.5 text-amber-400" /> : <Info className="w-3.5 h-3.5 text-blue-400" />}
      </div>
      <div className="text-gray-600 dark:text-slate-400 leading-relaxed font-medium">{children}</div>
    </div>
  )
}

// ── Step Row ────────────────────────────────────
function StepRow({ number, title, children }: { number: number; title: string; children: React.ReactNode }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: number * 0.05 }}
      className="relative pl-12 pb-8 last:pb-0 group"
    >
      {/* Connector line */}
      <div className="absolute left-[18px] top-10 bottom-0 w-px bg-gray-200 dark:bg-white/10 group-last:hidden" />
      
      {/* Number badge */}
      <div className="absolute left-0 top-0 w-9 h-9 rounded-xl bg-[#0d1117] border border-orange-500/20 flex items-center justify-center font-black text-orange-500 text-xs shadow-sm ring-4 ring-white dark:ring-[#020617] group-hover:border-orange-500/50 transition-colors">
        {number}
      </div>

      <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2.5 tracking-tight group-hover:text-orange-500 transition-colors">
        {title}
      </h3>
      <div className="text-[0.8rem] text-gray-600 dark:text-slate-400 space-y-3 leading-relaxed">
        {children}
      </div>
    </motion.div>
  )
}

// ── Main Quickstart component ───────────────────
export function QuickstartSteps() {
  return (
    <div className="mt-8 max-w-2xl mx-auto px-4">
      <StepRow number={1} title="Check Installation">
        <p>Ensure Keploy is ready on your path. Install via a single command if missing:</p>
        <CodeBlock code={`curl --silent --location "https://keploy.io/oss/latest" | bash`} />
        <p className="text-[10px] italic">Verify version with <code>keploy --version</code> before proceeding.</p>
      </StepRow>

      <StepRow number={2} title="Prepare the Sample App & Database">
        <p>Clone the Echo + PostgreSQL sample and fetch go modules:</p>
        <CodeBlock code={`git clone https://github.com/keploy/samples-go.git && cd samples-go/echo-sql\ngo mod download`} />
        
        <p>Initialize the PostgreSQL engine using Docker:</p>
        <CodeBlock code="docker-compose up postgres" />
        
        <Note type="warning">
          <strong>Configuration Change:</strong> Open <code>main.go</code> and locate line 41. Update the host from <code>postgres</code> to <code>localhost</code> so the binary can connect to the Docker container.
        </Note>

        <p>Compile the binary:</p>
        <CodeBlock code="go build -o echo-psql-url-shortener" />
      </StepRow>

      <StepRow number={3} title="Record API Traffic">
        <p>Start your application under Keploy's interceptor:</p>
        <CodeBlock code={`sudo -E PATH=$PATH keploy record -c "./echo-psql-url-shortener"`} />
        <Note>
          Keploy uses eBPF for zero-code interception. <code>sudo -E</code> is required to attach the proxy at the kernel socket layer.
        </Note>
      </StepRow>

      <StepRow number={4} title="Capture Test Cases">
        <p>Make real API calls to populate your test suite. Keploy automatically serializes these as YAML:</p>
        
        <p className="font-bold text-gray-800 dark:text-slate-200 mt-2">① Generate Shortened URL (POST)</p>
        <CodeBlock code={`curl --request POST \\\n  --url http://localhost:8082/url \\\n  --header 'content-type: application/json' \\\n  --data '{ "url": "https://google.com"}'`} />
        
        <p className="font-bold text-gray-800 dark:text-slate-200 mt-2">② Test the Redirect (GET)</p>
        <CodeBlock code="curl http://localhost:8082/Lhr4BWAi" />
        
        <p className="mt-2">✅ After calls are finished, quit the process (Ctrl+C). A <code>keploy/</code> folder with tests and mocks is now created.</p>
      </StepRow>

      <StepRow number={5} title="Replay & Validate">
        <p>Re-run the tests. Keploy will now serve its stored responses instantly — <strong>no live Postgres required</strong>:</p>
        <CodeBlock code={`sudo -E PATH=$PATH keploy test -c "./echo-psql-url-shortener"`} />
        
        <p>Expected Output:</p>
        <CodeBlock 
          lang="output"
          code={[
            'keploy: [info]  ... running test-1 for test-set-0',
            'keploy: [info]  ... result for test-set-0 with test-1: PASSED',
            'keploy: [info]  ... running test-2 for test-set-0',
            'keploy: [info]  ... result for test-set-0 with test-2: PASSED',
            '<=========================================>  TESTRUN SUMMARY',
            '        Tests passed  : 2 | Tests failed  : 0',
            '<=========================================>'
          ].join('\n')}
        />
        <p>Mission complete! Your application is now fully tested without manual mocks. 😄</p>
      </StepRow>
    </div>
  )
}
