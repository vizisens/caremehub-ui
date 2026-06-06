// Version: 4.1.0 — Prompt (empty action functions + console logs)
import { useState, useEffect, useRef } from 'react';
import './Prompt.css';

// ── Button action handlers (empty — wire up app logic here) ────
function onAttachClick()  { console.log('[Prompt] Attach button clicked'); }
function onCameraClick()  { console.log('[Prompt] Camera button clicked'); }
function onMicClick()     { console.log('[Prompt] Microphone button clicked'); }
function onLiveClick()    { console.log('[Prompt] Live conversation button clicked'); }
function onTabChange(idx) { console.log(`[Prompt] Tab changed → tab ${idx + 1}`); }

// chatTabLabels: first tab defaults to 'chat' — others empty, set by app code
export default function Prompt({ chatTabLabels = ['chat', '', '', ''] }) {
  const [text, setText] = useState('');
  const [isCentered, setIsCentered] = useState(false);
  const [messages, setMessages] = useState([]);
  const [sending, setSending] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const chatEndRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape' && isCentered) collapse();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isCentered]);

  const collapse = () => {
    setIsCentered(false);
    textareaRef.current?.blur();
  };

  const handleTabChange = (idx) => {
    setActiveTab(idx);
    onTabChange(idx);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSend = async () => {
    if (!text.trim() || sending) return;
    console.log('[Prompt] Send button clicked — message:', text.trim());
    setSending(true);
    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text: text.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages(prev => [...prev, userMsg]);
    const promptToSend = text.trim();
    setText('');
    collapse();

    // TODO: replace with real AI call
    setTimeout(() => {
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        sender: 'ai',
        text: `Echo: ${promptToSend}`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }]);
      setSending(false);
    }, 700);
  };

  return (
    <>
      {/* ── 4 Chat Tabs ──────────────────────────────────── */}
      <div className="chat-tabs" role="tablist">
        {[0, 1, 2, 3].map(i => (
          <button
            key={i}
            role="tab"
            className={`chat-tab ${activeTab === i ? 'active' : ''}`}
            aria-selected={activeTab === i}
            onClick={() => handleTabChange(i)}
          >
            {!chatTabLabels[i] && <span className="chat-tab-num">{i + 1}</span>}
            {chatTabLabels[i] || ''}
          </button>
        ))}
      </div>

      {/* ── Chat messages — only shown on tab 1 ─────────── */}
      <div className="chat-body">
        {activeTab === 0 && messages.length > 0 && (
          <div className="prompt-messages">
            {messages.map(msg => (
              <div key={msg.id} className={`prompt-msg ${msg.sender}`}>
                <p className="prompt-msg-text">{msg.text}</p>
                <span className="prompt-msg-time">{msg.time}</span>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>
        )}
      </div>

      {/* ── Backdrop ──────────────────────────────────────── */}
      <div
        className={`prompt-backdrop ${isCentered ? 'active' : ''}`}
        onMouseDown={(e) => { if (e.target === e.currentTarget) collapse(); }}
      />

      {/* ── Prompt bar ────────────────────────────────────── */}
      <div className={`prompt-footer ${isCentered ? 'is-centered' : ''}`}>
        <div className="prompt-container">

          {isCentered && (
            <div className="prompt-header-row">
              <button className="prompt-collapse-btn" onClick={collapse} title="Collapse">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="4 14 10 14 10 20"/>
                  <polyline points="20 10 14 10 14 4"/>
                  <line x1="14" y1="10" x2="21" y2="3"/>
                  <line x1="10" y1="14" x2="3" y2="21"/>
                </svg>
              </button>
            </div>
          )}

          <div className="prompt-main-layout">
            {/* Attach */}
            <button
              id="btn-attach"
              className="prompt-icon-btn prompt-attach-btn"
              title="Attach file"
              onClick={onAttachClick}
            >
              <svg className="action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>
              </svg>
            </button>

            {/* Textarea */}
            <div className="prompt-input-row">
              <textarea
                ref={textareaRef}
                id="prompt-textarea"
                className="prompt-input"
                placeholder="Ask anything…"
                value={text}
                onChange={e => setText(e.target.value)}
                onFocus={() => setIsCentered(true)}
                onKeyDown={handleKeyDown}
                rows={1}
              />
            </div>

            <div className="prompt-divider" />

            {/* Camera */}
            <button
              id="btn-camera"
              className="prompt-icon-btn prompt-camera-btn"
              title="Camera"
              onClick={onCameraClick}
            >
              <svg className="action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                <circle cx="12" cy="13" r="4"/>
              </svg>
            </button>

            {/* Mic */}
            <button
              id="btn-mic"
              className="prompt-icon-btn prompt-mic-btn"
              title="Microphone"
              onClick={onMicClick}
            >
              <svg className="action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
                <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
                <line x1="12" y1="19" x2="12" y2="23"/>
                <line x1="8" y1="23" x2="16" y2="23"/>
              </svg>
            </button>

            {/* Live */}
            <button
              id="btn-live"
              className="prompt-icon-btn prompt-live-btn"
              title="Live conversation"
              onClick={onLiveClick}
            >
              <svg className="action-icon live-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 10a7 7 0 0 1 14 0"/>
                <path d="M8 10a4 4 0 0 1 8 0"/>
                <circle cx="12" cy="10" r="1.5" fill="currentColor"/>
                <path d="M12 14v4"/>
                <path d="M10 18h4"/>
              </svg>
            </button>

            {/* Send */}
            <button
              id="btn-send"
              className="prompt-send-btn"
              onClick={handleSend}
              disabled={!text.trim() || sending}
              title="Send"
            >
              <svg className="send-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"/>
                <polygon points="22 2 15 22 11 13 2 9 22 2"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
