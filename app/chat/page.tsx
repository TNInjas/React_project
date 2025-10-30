'use client'

import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { Send, Sparkles, LogOut, Loader2 } from 'lucide-react'
import { supabase } from '@/lib/supabase'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
}

export default function ChatPage() {
  const router = useRouter()
  const messagesEndRef = useRef<HTMLDivElement>(null)
  
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [pageLoading, setPageLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    const checkUser = async () => {
      try {
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) {
          router.push('/auth/login')
          return
        }
        setPageLoading(false)
      } catch (error) {
        console.error('Auth error:', error)
        router.push('/auth/login')
      }
    }
    checkUser()
  }, [router])

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || loading) return

    const userMessage = input.trim()
    setInput('')
    setError('')
    setLoading(true)

    // Add user message
    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: userMessage
    }
    setMessages(prev => [...prev, userMsg])

    try {
      const userId = localStorage.getItem('user_id')
      
      const response = await fetch('http://localhost:5000/api/chat/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-User-ID': userId || ''
        },
        body: JSON.stringify({
          message: userMessage,
          session_id: 'default'
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to get response')
      }

      // Add AI message
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.response || 'No response'
      }
      setMessages(prev => [...prev, aiMsg])
    } catch (err: any) {
      console.error('Error:', err)
      setError(err.message || 'Failed to send message')
      // Remove user message on error
      setMessages(prev => prev.slice(0, -1))
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    localStorage.removeItem('user_id')
    router.push('/')
  }

  if (pageLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#0A0A0A]">
        <Sparkles className="animate-spin text-blue-400" size={48} />
      </div>
    )
  }

  return (
    <div className="flex h-screen flex-col bg-[#0A0A0A] text-white">
      {/* Header */}
      <div className="flex h-16 items-center justify-between border-b border-white/5 px-6">
        <h1 className="text-xl font-bold flex items-center gap-2">
          <Sparkles size={24} className="text-blue-400" />
          Startup Guide AI
        </h1>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-lg px-4 py-2 hover:bg-white/5"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto">
        {messages.length === 0 ? (
          <div className="flex h-full items-center justify-center flex-col gap-6">
            <Sparkles size={48} className="text-blue-400" />
            <h2 className="text-2xl font-bold">Ask me anything</h2>
            <p className="text-white/60">About startups, ideas, MVP, and more...</p>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto py-8 px-4 space-y-4">
            {messages.map(msg => (
              <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-md rounded-lg px-4 py-2 ${
                  msg.role === 'user' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-white/10 text-white/90'
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white/10 rounded-lg px-4 py-2">
                  <Loader2 className="animate-spin text-blue-400" size={20} />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input */}
      <div className="border-t border-white/5 p-4">
        {error && (
          <div className="mb-3 text-red-400 text-sm">{error}</div>
        )}
        <form onSubmit={sendMessage} className="max-w-4xl mx-auto">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              disabled={loading}
              placeholder="Type your question..."
              className="flex-1 bg-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              autoFocus
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 rounded-lg px-4 py-2 flex items-center gap-2"
            >
              <Send size={20} />
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
