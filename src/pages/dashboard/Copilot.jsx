// KIROVA.AI — AI Copilot Page

import { useState, useEffect, useRef } from 'react';
import { Send, Bot, User, Sparkles } from 'lucide-react';
import { PageHeader } from '../../components/ui';
import { copilotService } from '../../services/copilotService';
import '../dashboard.css';

const SUGGESTED_PROMPTS = [
  'Why are sales declining?',
  'Which products are performing best?',
  'Forecast next month\'s revenue.',
  'Which customers are at risk of churning?',
  'Where should we increase inventory?',
  'Give me a summary of this month\'s business.',
];

function Message({ msg }) {
  const isUser = msg.role === 'user';
  return (
    <div className={`chat-msg ${isUser ? 'user' : 'assistant'}`}>
      <div className={`chat-avatar ${isUser ? 'user-av' : 'ai-av'}`}>
        {isUser ? <User size={14} /> : 'K'}
      </div>
      <div className="chat-content">
        <div className="chat-bubble-msg">
          {/* Parse bold markdown */}
          {msg.content.split(/(\*\*[^*]+\*\*)/).map((part, i) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return <strong key={i} style={{ color: 'var(--text-primary)' }}>{part.slice(2,-2)}</strong>;
            }
            return <span key={i}>{part}</span>;
          })}
        </div>

        {/* Metric cards */}
        {msg.metrics?.length > 0 && (
          <div className="chat-metric-grid">
            {msg.metrics.map((m, i) => (
              <div key={i} className="chat-metric-card">
                <div className="chat-metric-card-val">{m.value}</div>
                <div className="chat-metric-card-label">{m.label}</div>
                {m.change !== null && m.change !== undefined && (
                  <div className={`chat-metric-card-chg ${m.change > 0 ? 'up' : 'down'}`}>
                    {m.change > 0 ? '+' : ''}{m.change}%
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Action chips */}
        {msg.actions?.length > 0 && (
          <div className="chat-actions">
            {msg.actions.map((a, i) => (
              <button key={i} className="chat-action-btn">{a}</button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ThinkingIndicator() {
  return (
    <div className="chat-msg assistant">
      <div className="chat-avatar ai-av">K</div>
      <div className="chat-thinking">
        <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginRight: 4 }}>Analyzing</span>
        <div className="thinking-dot" />
        <div className="thinking-dot" />
        <div className="thinking-dot" />
      </div>
    </div>
  );
}

export default function CopilotPage() {
  const [messages, setMessages] = useState([
    {
      id: 0,
      role: 'assistant',
      content: 'Hi! I\'m KIROVA Copilot — your AI business analyst. Ask me anything about your business data, forecasts, inventory, customers, or performance.',
      metrics: null,
      actions: ['Why are sales declining?', 'What\'s my revenue forecast?', 'Show me at-risk customers'],
    }
  ]);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => { scrollToBottom(); }, [messages, thinking]);

  const sendMessage = async (text) => {
    const msg = (text || input).trim();
    if (!msg || thinking) return;

    setInput('');
    setMessages(prev => [...prev, { id: Date.now(), role: 'user', content: msg }]);
    setThinking(true);

    try {
      const response = await copilotService.sendMessage(msg);
      setMessages(prev => [...prev, response]);
    } catch (e) {
      setMessages(prev => [...prev, {
        id: Date.now(),
        role: 'assistant',
        content: 'I encountered an error analyzing your data. Please try again.',
        metrics: null,
        actions: null,
      }]);
    } finally {
      setThinking(false);
    }
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="page-enter" style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 60px - 64px)' }}>
      <PageHeader
        title="KIROVA Copilot"
        subtitle="Ask questions about your business data in plain English."
      />

      {/* Chat + suggestions layout */}
      <div style={{ display: 'flex', gap: 'var(--space-5)', flex: 1, minHeight: 0 }}>
        {/* Suggestions sidebar */}
        <div style={{
          width: 220,
          flexShrink: 0,
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--space-4)',
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 'var(--space-3)' }}>
              <Sparkles size={14} color="var(--brand)" />
              <span style={{ fontSize: 'var(--text-xs)', fontWeight: 'var(--fw-semibold)', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Suggested
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
              {SUGGESTED_PROMPTS.map(prompt => (
                <button
                  key={prompt}
                  onClick={() => sendMessage(prompt)}
                  disabled={thinking}
                  style={{
                    padding: '8px 12px',
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-md)',
                    fontSize: 'var(--text-xs)',
                    color: 'var(--text-secondary)',
                    cursor: 'pointer',
                    textAlign: 'left',
                    lineHeight: 1.5,
                    transition: 'all var(--duration-fast)',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--brand)'; e.currentTarget.style.color = 'var(--brand)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Chat area */}
        <div className="copilot-page" style={{ flex: 1 }}>
          <div className="copilot-messages">
            {messages.map(msg => (
              <Message key={msg.id} msg={msg} />
            ))}
            {thinking && <ThinkingIndicator />}
            <div ref={messagesEndRef} />
          </div>

          <div className="copilot-input-bar">
            <textarea
              ref={textareaRef}
              className="copilot-textarea"
              placeholder="Ask anything about your business... (Enter to send, Shift+Enter for newline)"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              disabled={thinking}
              rows={1}
              id="copilot-input"
            />
            <button
              onClick={() => sendMessage()}
              disabled={!input.trim() || thinking}
              id="copilot-send-btn"
              style={{
                width: 42, height: 42,
                borderRadius: 'var(--radius-md)',
                background: input.trim() && !thinking ? 'var(--brand)' : 'var(--bg-surface-2)',
                border: '1px solid',
                borderColor: input.trim() && !thinking ? 'var(--brand)' : 'var(--border)',
                color: input.trim() && !thinking ? 'var(--text-inverse)' : 'var(--text-muted)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: input.trim() && !thinking ? 'pointer' : 'not-allowed',
                transition: 'all var(--duration-fast)',
                flexShrink: 0,
              }}
              aria-label="Send message"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
