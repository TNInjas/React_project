'use client'

import React from 'react'
import { ChatSession } from '@/types'
import { Plus, MessageSquare, LogOut, Settings } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

interface SidebarProps {
  sessions: ChatSession[]
  currentSessionId?: string
  onSelectSession: (sessionId: string) => void
  onNewChat: () => void
}

export default function Sidebar({
  sessions,
  currentSessionId,
  onSelectSession,
  onNewChat,
}: SidebarProps) {
  const router = useRouter()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    localStorage.removeItem('user_id')
    router.push('/')
  }

  return (
    <aside className="w-72 transform border-r border-white/5 bg-[#0F0F0F] backdrop-blur-xl flex flex-col h-screen">
      {/* Header */}
      <div className="flex h-16 items-center justify-between border-b border-white/5 px-4">
        <div className="flex items-center gap-2">
          <span className="font-semibold">Startup Guide</span>
        </div>
        <button
          onClick={onNewChat}
          className="rounded-lg bg-white/5 p-2 transition-all hover:bg-white/10 hover:scale-105"
        >
          <Plus size={20} />
        </button>
      </div>

      {/* Sessions List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {sessions.map((session) => (
          <button
            key={session.id}
            onClick={() => onSelectSession(session.id)}
            className={`group flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm transition-all ${
              currentSessionId === session.id
                ? 'bg-white/10 text-white'
                : 'text-white/60 hover:bg-white/5 hover:text-white'
            }`}
          >
            <MessageSquare size={18} className="flex-shrink-0" />
            <span className="flex-1 truncate">{session.title}</span>
          </button>
        ))}
      </div>

      {/* Footer */}
      <div className="border-t border-white/5 p-3 space-y-2">
        <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-white/60 transition-all hover:bg-white/5 hover:text-white">
          <Settings size={18} />
          Settings
        </button>
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-white/60 transition-all hover:bg-white/5 hover:text-red-400"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </aside>
  )
}
