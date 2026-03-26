'use client'

import React from 'react'
import Image from 'next/image'

export function Logo() {
  return (
    <div className="relative w-9 h-9 flex-shrink-0 group-hover:scale-105 transition-transform duration-300">
      <Image
        src="https://avatars.githubusercontent.com/u/92252485"
        alt="Keploy Logo"
        width={36}
        height={36}
        className="rounded-xl object-cover shadow-lg ring-2 ring-orange-500/20"
        priority
      />
    </div>
  )
}
