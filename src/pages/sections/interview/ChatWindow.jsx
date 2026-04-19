import { useState, useRef, useEffect, useCallback } from 'react'
import { Send, RotateCcw, ChevronDown, Shield, Bot, User, Sparkles } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import { interviewConfig } from '../../../data/skills'
import { useReducedMotion } from '../../../hooks/useReducedMotion'

/* ── Suggested prompts shown when chat is fresh ── */
const suggestedPrompts = [
  'What tech stack do you use?',
  'Tell me about your experience',
  'What projects have you built?',
  'What are your strengths?',
]

/* ── Mode Selector (pill-style) ── */
function ModeSelector({ mode, onChange }) {
  return (
    <div
      style={{
        display: 'inline-flex',
        gap: '2px',
        padding: '3px',
        borderRadius: '8px',
        background: 'var(--color-bg-primary)',
        border: '1px solid var(--color-border-subtle)',
      }}
    >
      {interviewConfig.modes.map((m) => (
        <button
          key={m.value}
          onClick={() => onChange(m.value)}
          style={{
            padding: '0.4rem 0.7rem',
            minHeight: '32px',
            borderRadius: '6px',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.65rem',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            border: 'none',
            background: mode === m.value ? 'var(--color-accent-primary)' : 'transparent',
            color: mode === m.value ? 'var(--color-bg-primary)' : 'var(--color-text-tertiary)',
            fontWeight: mode === m.value ? 700 : 500,
            transition: 'all var(--transition-fast)',
            cursor: 'pointer',
          }}
        >
          {m.label}
        </button>
      ))}
    </div>
  )
}

/* ── Chat Message Bubble ── */
function ChatMessage({ message, reducedMotion }) {
  const isUser = message.role === 'user'

  const formatText = (text) => {
    let html = text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br>')
    return html
  }

  const bubble = (
    <div
      style={{
        display: 'flex',
        gap: '0.6rem',
        justifyContent: isUser ? 'flex-end' : 'flex-start',
        marginBottom: '1rem',
        alignItems: 'flex-start',
      }}
    >
      {/* Bot avatar */}
      {!isUser && (
        <div
          style={{
            width: '30px',
            height: '30px',
            borderRadius: '8px',
            background: 'var(--color-bg-card)',
            border: '1px solid var(--color-border-accent)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            marginTop: '2px',
          }}
        >
          <Bot size={15} style={{ color: 'var(--color-accent-primary)' }} />
        </div>
      )}

      <div style={{ maxWidth: '75%', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
        {/* Sender label */}
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.6rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: 'var(--color-text-tertiary)',
            textAlign: isUser ? 'right' : 'left',
            paddingLeft: isUser ? 0 : '0.15rem',
            paddingRight: isUser ? '0.15rem' : 0,
          }}
        >
          {isUser ? 'YOU' : 'AI SUMEET'}
        </span>

        <div
          style={{
            padding: '0.8rem 1rem',
            borderRadius: isUser ? '12px 12px 2px 12px' : '12px 12px 12px 2px',
            background: isUser
              ? 'var(--color-accent-primary)'
              : 'var(--color-bg-card)',
            color: isUser ? 'var(--color-bg-primary)' : 'var(--color-text-primary)',
            fontSize: 'var(--text-sm)',
            lineHeight: 1.7,
            border: isUser ? 'none' : '1px solid var(--color-border-subtle)',
            boxShadow: isUser ? 'none' : 'var(--shadow-card)',
          }}
        >
          <div dangerouslySetInnerHTML={{ __html: formatText(message.content) }} />
          {message.source && (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
                marginTop: '0.5rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.6rem',
                color: isUser ? 'rgba(255,255,255,0.5)' : 'var(--color-text-tertiary)',
                letterSpacing: '0.05em',
              }}
            >
              <Sparkles size={10} /> {message.source}
            </span>
          )}
        </div>
      </div>

      {/* User avatar */}
      {isUser && (
        <div
          style={{
            width: '30px',
            height: '30px',
            borderRadius: '8px',
            background: 'var(--color-accent-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            marginTop: '2px',
          }}
        >
          <User size={15} style={{ color: 'var(--color-bg-primary)' }} />
        </div>
      )}
    </div>
  )

  if (reducedMotion) return bubble

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
    >
      {bubble}
    </motion.div>
  )
}

/* ── Typing Indicator ── */
function TypingIndicator() {
  return (
    <div style={{ display: 'flex', gap: '0.6rem', justifyContent: 'flex-start', marginBottom: '1rem', alignItems: 'flex-start' }}>
      <div
        style={{
          width: '30px',
          height: '30px',
          borderRadius: '8px',
          background: 'var(--color-bg-card)',
          border: '1px solid var(--color-border-accent)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <Bot size={15} style={{ color: 'var(--color-accent-primary)' }} />
      </div>
      <div
        style={{
          padding: '0.8rem 1rem',
          borderRadius: '12px 12px 12px 2px',
          background: 'var(--color-bg-card)',
          border: '1px solid var(--color-border-subtle)',
          display: 'flex',
          gap: '0.35rem',
          alignItems: 'center',
        }}
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            style={{
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              background: 'var(--color-accent-primary)',
              opacity: 0.6,
              animation: `pulse-glow 1.4s ease-in-out ${i * 0.2}s infinite`,
            }}
          />
        ))}
      </div>
    </div>
  )
}

/* ── Main Chat Window ── */
export default function ChatWindow() {
  const reducedMotion = useReducedMotion()
  const [mode, setMode] = useState('Professional')
  const [messages, setMessages] = useState(() => {
    try {
      const stored = localStorage.getItem(interviewConfig.historyKey)
      if (stored) {
        const parsed = JSON.parse(stored)
        if (Array.isArray(parsed) && parsed.length > 0) return parsed
      }
    } catch {}
    return [
      { role: 'assistant', content: interviewConfig.defaultGreeting, source: '' },
    ]
  })
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [showScroll, setShowScroll] = useState(false)

  const chatEndRef = useRef(null)
  const chatContainerRef = useRef(null)
  const inputRef = useRef(null)

  const isFreshChat = messages.length <= 1

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem(interviewConfig.historyKey, JSON.stringify(messages))
  }, [messages])

  // Scroll handling
  const scrollToBottom = useCallback(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  const handleScroll = useCallback(() => {
    const el = chatContainerRef.current
    if (!el) return
    const atBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 80
    setShowScroll(!atBottom)
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages, loading, scrollToBottom])

  // Send message
  const sendMessage = async (overrideText) => {
    const text = (overrideText || input).trim()
    if (!text || loading) return

    const userMsg = { role: 'user', content: text }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      const history = [...messages, userMsg]
        .filter((m) => m.role === 'user' || m.role === 'assistant')
        .map(({ role, content }) => ({ role, content }))
        .slice(-interviewConfig.maxHistory)

      const res = await fetch(interviewConfig.apiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `[Tone: ${mode}] ${text}`,
          history,
        }),
      })

      if (!res.ok) throw new Error('Server error')

      const data = await res.json()
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: data.reply || '⚠️ No response from server.', source: data.source || '' },
      ])
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: '⚠️ Error: Backend unreachable.', source: '' },
      ])
    } finally {
      setLoading(false)
      inputRef.current?.focus()
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const clearChat = () => {
    localStorage.removeItem(interviewConfig.historyKey)
    localStorage.removeItem(interviewConfig.uiStateKey)
    setMessages([
      { role: 'assistant', content: interviewConfig.defaultGreeting, source: '' },
    ])
  }

  return (
    <div className="interview-shell">
      {/* Header Bar */}
      <div className="interview-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {/* Status dot */}
          <div
            style={{
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              background: 'var(--color-accent-success)',
              boxShadow: '0 0 8px rgba(34,197,94,0.5)',
              animation: 'pulse-glow 2s ease-in-out infinite',
              flexShrink: 0,
            }}
          />
          <div>
            <h2
              style={{
                fontSize: 'var(--text-base)',
                fontWeight: 700,
                color: 'var(--color-text-primary)',
                lineHeight: 1.2,
              }}
            >
              Interview Sumeet
            </h2>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.6rem',
                color: 'var(--color-text-tertiary)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
              }}
            >
              AI Simulation • Online
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          {/* Secure channel badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.3rem',
              padding: '0.25rem 0.55rem',
              borderRadius: '4px',
              border: '1px solid var(--color-border-accent)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.55rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--color-accent-primary)',
              opacity: 0.7,
            }}
          >
            <Shield size={10} /> Secure Channel
          </div>
          <ModeSelector mode={mode} onChange={setMode} />
          <button
            onClick={clearChat}
            aria-label="Clear chat"
            title="Clear conversation"
            className="interview-icon-btn"
          >
            <RotateCcw size={15} />
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div
        ref={chatContainerRef}
        onScroll={handleScroll}
        className="interview-messages"
      >
        <AnimatePresence>
          {messages.map((msg, i) => (
            <ChatMessage key={i} message={msg} reducedMotion={reducedMotion} />
          ))}
        </AnimatePresence>

        {/* Suggested prompts when fresh */}
        {isFreshChat && !loading && (
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.4rem',
              padding: '0.5rem 0',
              justifyContent: 'center',
            }}
          >
            {suggestedPrompts.map((prompt) => (
              <button
                key={prompt}
                onClick={() => sendMessage(prompt)}
                className="interview-suggestion"
              >
                {prompt}
              </button>
            ))}
          </div>
        )}

        {loading && <TypingIndicator />}
        <div ref={chatEndRef} />

        {/* Scroll to bottom button */}
        {showScroll && (
          <button
            onClick={scrollToBottom}
            aria-label="Scroll to bottom"
            className="interview-scroll-btn"
          >
            <ChevronDown size={18} />
          </button>
        )}
      </div>

      {/* Input Area */}
      <div className="interview-input-area">
        <textarea
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask AI Sumeet anything..."
          rows={1}
          className="interview-textarea"
          onInput={(e) => {
            e.target.style.height = 'auto'
            e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px'
          }}
        />
        <button
          onClick={() => sendMessage()}
          disabled={loading || !input.trim()}
          aria-label="Send message"
          className="interview-send-btn"
          style={{
            opacity: loading || !input.trim() ? 0.4 : 1,
          }}
        >
          <Send size={18} />
        </button>
      </div>

      <style>{`
        .interview-shell {
          display: flex;
          flex-direction: column;
          flex: 1;
          min-height: 0;
          overflow: hidden;
          background: var(--color-bg-primary);
        }

        .interview-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.65rem 1rem;
          border-bottom: 1px solid var(--color-border-subtle);
          background: var(--color-bg-secondary);
          flex-shrink: 0;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .interview-messages {
          flex: 1;
          min-height: 0;
          overflow-y: auto;
          padding: 1rem 1rem 0.5rem;
          position: relative;
        }

        /* Slightly wider on desktop */
        @media (min-width: 768px) {
          .interview-messages {
            padding: 1.25rem 2rem 0.5rem;
          }
        }
        @media (min-width: 1200px) {
          .interview-messages {
            padding: 1.25rem 4rem 0.5rem;
          }
        }

        .interview-input-area {
          padding: 0.6rem 0.75rem calc(0.6rem + env(safe-area-inset-bottom, 0px));
          border-top: 1px solid var(--color-border-subtle);
          background: var(--color-bg-secondary);
          display: flex;
          gap: 0.5rem;
          align-items: flex-end;
          flex-shrink: 0;
        }

        @media (min-width: 768px) {
          .interview-input-area {
            padding: 0.65rem 2rem calc(0.65rem + env(safe-area-inset-bottom, 0px));
          }
        }
        @media (min-width: 1200px) {
          .interview-input-area {
            padding: 0.65rem 4rem calc(0.65rem + env(safe-area-inset-bottom, 0px));
          }
        }

        .interview-textarea {
          flex: 1;
          resize: none;
          padding: 0.7rem 0.9rem;
          border-radius: 10px;
          border: 1px solid var(--color-border-subtle);
          background: var(--color-bg-card);
          color: var(--color-text-primary);
          font-size: var(--text-sm);
          font-family: var(--font-body);
          line-height: 1.5;
          outline: none;
          max-height: 120px;
          overflow-y: auto;
          transition: border-color var(--transition-fast);
        }
        .interview-textarea:focus {
          border-color: var(--color-border-accent);
        }

        .interview-send-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 42px;
          height: 42px;
          border-radius: 10px;
          background: var(--color-accent-primary);
          color: var(--color-bg-primary);
          border: none;
          cursor: pointer;
          flex-shrink: 0;
          transition: opacity var(--transition-fast), transform var(--transition-fast);
        }
        .interview-send-btn:hover:not(:disabled) {
          transform: scale(1.05);
        }
        .interview-send-btn:active:not(:disabled) {
          transform: scale(0.95);
        }

        .interview-icon-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          border-radius: 8px;
          border: 1px solid var(--color-border-subtle);
          color: var(--color-text-tertiary);
          background: transparent;
          cursor: pointer;
          transition: color var(--transition-fast), border-color var(--transition-fast);
        }
        .interview-icon-btn:hover {
          color: var(--color-accent-primary);
          border-color: var(--color-border-accent);
        }

        .interview-suggestion {
          padding: 0.4rem 0.75rem;
          border-radius: 20px;
          border: 1px solid var(--color-border-subtle);
          background: var(--color-bg-card);
          color: var(--color-text-secondary);
          font-family: var(--font-body);
          font-size: var(--text-xs);
          cursor: pointer;
          transition: all var(--transition-fast);
          white-space: nowrap;
        }
        .interview-suggestion:hover {
          border-color: var(--color-accent-primary);
          color: var(--color-accent-primary);
          background: rgba(79, 209, 197, 0.06);
        }

        .interview-scroll-btn {
          position: sticky;
          bottom: 0.5rem;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: var(--color-bg-card);
          border: 1px solid var(--color-border-subtle);
          color: var(--color-text-secondary);
          box-shadow: var(--shadow-card);
          z-index: 5;
          cursor: pointer;
          transition: border-color var(--transition-fast);
        }
        .interview-scroll-btn:hover {
          border-color: var(--color-border-accent);
        }
      `}</style>
    </div>
  )
}
