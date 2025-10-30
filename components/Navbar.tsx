import React from 'react'
import { Sparkles } from 'lucide-react'

export default function Navbar() {
  return (
    <header className="flex h-16 items-center justify-between border-b border-white/5 px-6 backdrop-blur-xl">
      <button className="rounded-lg p-2 transition-colors hover:bg-white/5 lg:hidden">
        {/* Menu icon for mobile */}
      </button>
      <div className="flex items-center gap-2">
        <div className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
        <span className="text-sm text-white/60">AI Assistant Active</span>
      </div>
    </header>
  )
}
