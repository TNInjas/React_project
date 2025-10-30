'use client'

import { useState } from 'react'
import { Send } from 'lucide-react'

interface ChatInputProps {
  onSend: (message: string) => void
  disabled?: boolean
}

export default function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [message, setMessage] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (message.trim() && !disabled) {
      onSend(message)
      setMessage('')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="border-t border-white/5 p-4 backdrop-blur-xl">
      <div className="mx-auto max-w-3xl">
        <div className="relative flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-2 transition-all focus-within:border-blue-500/50 focus-within:bg-white/10">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            disabled={disabled}
            placeholder="Ask about your startup journey..."
            className="flex-1 bg-transparent px-4 py-2 text-sm text-white placeholder-white/40 focus:outline-none disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={disabled || !message.trim()}
            className="group flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 transition-all hover:bg-blue-700 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            <Send size={18} className="transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </div>
    </form>
  )
}
