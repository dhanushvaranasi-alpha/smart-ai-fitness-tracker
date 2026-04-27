import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const BACKEND_URL = 'http://localhost:8000';

const DEFAULT_SYSTEM_PROMPT =
  'You are ForgeAi, an elite AI fitness coach integrated into the ForgeAi training platform. ' +
  'You provide personalized, data-driven workout and nutrition advice. ' +
  'Be concise, actionable, and motivating.';

export default function ForgeAIChat() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [noKeyBanner, setNoKeyBanner] = useState(false);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  const apiKey = localStorage.getItem('forgeai_api_key');
  const model = localStorage.getItem('forgeai_model') || 'claude-3-5-sonnet-20241022';
  const systemPrompt = localStorage.getItem('forgeai_system_prompt') || DEFAULT_SYSTEM_PROMPT;
  const modelLabel = model.startsWith('gpt')
    ? 'OpenAI GPT-4o'
    : model.startsWith('gemini')
    ? `Google Gemini (${model})`
    : 'Claude 3.5';

  useEffect(() => {
    if (!apiKey) setNoKeyBanner(true);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || loading) return;

    if (!apiKey) {
      navigate('/settings');
      return;
    }

    const userMsg = { role: 'user', content: text };
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
    setLoading(true);

    try {
      const res = await fetch(`${BACKEND_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          api_key: apiKey,
          model,
          history: messages,
          system: systemPrompt,
        }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({ detail: `HTTP ${res.status}` }));
        throw new Error(err.detail);
      }

      const data = await res.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.response }]);
    } catch (err) {
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: `Sorry, I ran into an error: ${err.message}\n\nPlease check your API key in Settings and make sure the backend server is running.`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleTextareaChange = (e) => {
    setInput(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = Math.min(e.target.scrollHeight, 128) + 'px';
  };

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col">

      {/* TopAppBar */}
      <header className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-50">
        <div className="flex items-center justify-between px-4 py-3 w-full max-w-5xl mx-auto">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden p-2 text-slate-500 hover:text-blue-600 transition-colors"
              onClick={() => document.dispatchEvent(new CustomEvent('open-mobile-sidebar'))}
            >
              <span className="material-symbols-outlined text-2xl">menu</span>
            </button>
            <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
              <span
                className="material-symbols-outlined text-white text-lg"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                smart_toy
              </span>
            </div>
            <div>
              <h1 className="font-lexend font-black text-blue-600 text-xl leading-tight italic">ForgeAi</h1>
              <p className="text-[11px] text-tertiary flex items-center gap-1.5">
                <span className="w-2 h-2 bg-tertiary rounded-full inline-block animate-pulse"></span>
                AI Coach Active · {modelLabel}
              </p>
            </div>
          </div>
          <button
            onClick={() => navigate('/settings')}
            className="p-2 text-slate-400 hover:text-blue-600 transition-colors rounded-lg hover:bg-slate-50"
            title="Settings"
          >
            <span className="material-symbols-outlined">settings</span>
          </button>
        </div>
      </header>

      {/* No API Key Banner */}
      {noKeyBanner && (
        <div className="max-w-5xl mx-auto w-full px-4 pt-4">
          <div className="bg-error-container/20 border border-error/20 rounded-xl p-4 flex items-center gap-3">
            <span
              className="material-symbols-outlined text-error flex-shrink-0"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              warning
            </span>
            <p className="text-sm text-on-error-container flex-1">
              No API key set.{' '}
              <button
                className="text-primary font-bold underline"
                onClick={() => navigate('/settings')}
              >
                Go to Settings
              </button>{' '}
              to add your key before chatting.
            </p>
            <button
              onClick={() => setNoKeyBanner(false)}
              className="text-outline hover:text-on-surface transition-colors"
            >
              <span className="material-symbols-outlined text-sm">close</span>
            </button>
          </div>
        </div>
      )}

      {/* Messages Area */}
      <main className="flex-1 overflow-y-auto px-4 pt-4 pb-48 max-w-5xl mx-auto w-full space-y-6">

        {/* Empty state */}
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <span
                className="material-symbols-outlined text-primary text-3xl"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                smart_toy
              </span>
            </div>
            <h2 className="font-lexend font-bold text-xl text-on-surface mb-2">Ask ForgeAi anything</h2>
            <p className="text-secondary text-sm max-w-sm mb-6">
              Get personalized workout advice, nutrition guidance, and recovery insights powered by your LLM.
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              {[
                'Should I train today?',
                'Best post-workout meal?',
                'How to improve my VO2 max?',
              ].map(prompt => (
                <button
                  key={prompt}
                  onClick={() => {
                    setInput(prompt);
                    textareaRef.current?.focus();
                  }}
                  className="px-4 py-2 bg-white border border-outline-variant/40 rounded-full text-sm text-on-surface hover:border-primary hover:text-primary transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Message list */}
        {messages.map((msg, i) =>
          msg.role === 'user' ? (
            <div key={i} className="flex flex-col items-end gap-1">
              <div className="bg-primary-container text-on-primary-container px-4 py-3 rounded-2xl rounded-tr-none max-w-[85%] shadow-sm">
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
              </div>
              <span className="text-[10px] text-outline">You</span>
            </div>
          ) : (
            <div key={i} className="flex flex-col items-start gap-1">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                  <span
                    className="material-symbols-outlined text-white text-sm"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    smart_toy
                  </span>
                </div>
                <span className="font-lexend font-black italic text-blue-600 text-sm">ForgeAi</span>
              </div>
              <div className="bg-white border border-gray-100 px-4 py-3 rounded-2xl rounded-tl-none max-w-[90%] shadow-sm">
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
              </div>
              <span className="text-[10px] text-outline ml-10">
                AI Analysis · {modelLabel}
              </span>
            </div>
          )
        )}

        {/* Typing indicator */}
        {loading && (
          <div className="flex flex-col items-start gap-1">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                <span
                  className="material-symbols-outlined text-white text-sm"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  smart_toy
                </span>
              </div>
              <span className="font-lexend font-black italic text-blue-600 text-sm">ForgeAi</span>
            </div>
            <div className="bg-white border border-gray-100 px-4 py-3 rounded-2xl rounded-tl-none shadow-sm">
              <div className="flex items-center gap-1.5 py-1">
                <span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                <span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                <span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </main>

      {/* Chat Input — sits above bottom nav on mobile */}
      <div className="fixed bottom-20 lg:bottom-0 left-0 w-full bg-white/95 backdrop-blur-lg border-t border-gray-100 px-4 pb-6 pt-3 z-40">
        <div className="max-w-5xl mx-auto">
          {/* Safety indicator */}
          <div className="flex items-center gap-1.5 py-1 px-3 bg-tertiary/10 rounded-full w-fit mb-2">
            <span
              className="material-symbols-outlined text-tertiary text-sm"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              verified_user
            </span>
            <span className="text-[10px] font-lexend font-bold text-tertiary uppercase tracking-wider">
              Safety Guardrail Active
            </span>
          </div>

          {/* Input row */}
          <div className="flex items-end gap-2 bg-surface-container-low p-2 rounded-2xl border border-outline-variant/30 focus-within:border-primary transition-colors">
            <textarea
              ref={textareaRef}
              className="flex-1 bg-transparent border-none focus:ring-0 text-on-surface placeholder:text-outline py-2 resize-none max-h-32 text-sm leading-relaxed"
              placeholder="Ask ForgeAi about your performance..."
              rows={1}
              value={input}
              onChange={handleTextareaChange}
              onKeyDown={handleKeyDown}
              disabled={loading}
            />
            <button
              onClick={sendMessage}
              disabled={loading || !input.trim()}
              className={`p-2 rounded-xl shadow-sm active:scale-90 transition-all flex-shrink-0 ${
                input.trim() && !loading
                  ? 'bg-primary text-white shadow-primary/20'
                  : 'bg-surface-container text-outline cursor-not-allowed'
              }`}
            >
              <span
                className="material-symbols-outlined"
                style={input.trim() && !loading ? { fontVariationSettings: "'FILL' 1" } : undefined}
              >
                send
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
