import React from 'react'

export function Timeline({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mt-10 mb-20 space-y-0">
      {children}
    </div>
  )
}
