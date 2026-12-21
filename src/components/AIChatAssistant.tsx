import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageSquare, Send, X } from 'lucide-react';
import { askAssistant, fetchAssistantStatus } from '../services/api';
import type { AssistantChatMessage } from '../types/portfolio';
import { useReducedMotion } from '../hooks/useReducedMotion';

const STARTER_QUESTIONS = [
  'What projects has Rohith built?',
  'Which technologies does Rohith work with?',
  'Tell me about his education.',
];

export function AIChatAssistant() {
  const [open, setOpen] = useState(false);
  const [available, setAvailable] = useState<boolean | null>(null);
  const [messages, setMessages] = useState<AssistantChatMessage[]>([
    {
      role: 'assistant',
      content:
        "Hi! Ask me about Rohith Reddy's skills, projects, education, or portfolio details. I only answer from verified information on this site.",
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const listEndRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    let active = true;
    fetchAssistantStatus()
      .then((res) => {
        if (active) {
          setAvailable(res.available);
        }
      })
      .catch(() => {
        if (active) {
          setAvailable(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (open) {
      listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open]);

  useEffect(() => {
    if (!open) {
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const sendMessage = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || loading || available === false) {
      return;
    }

    setError(null);
    const nextHistory: AssistantChatMessage[] = [
      ...messages,
      { role: 'user', content: trimmed },
    ];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    try {
      const response = await askAssistant(trimmed, messages.slice(-6));
      setMessages((prev) => [...prev, { role: 'assistant', content: response.reply }]);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Unable to reach the assistant right now. Please try again.';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    void sendMessage(input);
  };

  return (
    <div className="fixed right-5 bottom-5 z-40">
      <AnimatePresence>
        {open && (
          <motion.section
            initial={reduced ? false : { opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? undefined : { opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Ask Rohith's AI Assistant"
            className="mb-3 flex h-[480px] w-[min(380px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#111111] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-3">
              <div>
                <h3 className="font-display text-sm font-semibold text-[#F5F5F5]">
                  Ask Rohith&apos;s AI Assistant
                </h3>
                <p className="text-[11px] text-[#A1A1AA]">
                  Grounded in verified portfolio records
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] text-[#A1A1AA] transition-colors hover:text-[#F5F5F5]"
                aria-label="Close AI assistant"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {available === false ? (
              <div className="flex flex-1 flex-col justify-center p-6 text-center">
                <p className="text-sm font-medium text-[#F5F5F5]">
                  Assistant Not Configured
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                  This assistant requires a server-side Gemini API key configured in the
                  environment. Portfolio browsing and the contact form remain fully functional.
                </p>
              </div>
            ) : (
              <>
                <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
                  {messages.map((msg, idx) => (
                    <div
                      key={idx}
                      className={`flex ${
                        msg.role === 'user' ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      <div
                        className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed ${
                          msg.role === 'user'
                            ? 'bg-[#2563EB] text-[#F5F5F5]'
                            : 'border border-white/[0.08] bg-[#171717] text-[#F5F5F5]/90'
                        }`}
                      >
                        {msg.content}
                      </div>
                    </div>
                  ))}

                  {messages.length === 1 && (
                    <div className="pt-2">
                      <p className="mb-2 text-[11px] text-[#A1A1AA]">Suggested questions:</p>
                      <div className="flex flex-col gap-1.5">
                        {STARTER_QUESTIONS.map((q) => (
                          <button
                            key={q}
                            type="button"
                            onClick={() => void sendMessage(q)}
                            className="rounded-lg border border-white/[0.08] bg-[#171717] px-3 py-2 text-left text-xs text-[#A1A1AA] transition-colors hover:border-[#3B82F6]/60 hover:text-[#F5F5F5]"
                          >
                            {q}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {loading && (
                    <div className="flex justify-start">
                      <div className="rounded-xl border border-white/[0.08] bg-[#171717] px-3.5 py-2.5 text-xs text-[#A1A1AA]">
                        Thinking...
                      </div>
                    </div>
                  )}

                  {error && (
                    <p
                      role="alert"
                      className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300"
                    >
                      {error}
                    </p>
                  )}

                  <div ref={listEndRef} />
                </div>

                <form
                  onSubmit={handleSubmit}
                  className="flex items-center gap-2 border-t border-white/[0.08] p-3"
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about projects, skills..."
                    aria-label="Ask a question about Rohith Reddy"
                    className="min-w-0 flex-1 rounded-lg border border-white/[0.1] bg-[#171717] px-3 py-2 text-xs text-[#F5F5F5] placeholder-[#A1A1AA]/60 focus:border-[#3B82F6] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={loading || !input.trim()}
                    aria-label="Send question"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#2563EB] text-[#F5F5F5] transition-colors hover:bg-[#3B82F6] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </form>
              </>
            )}
          </motion.section>
        )}
      </AnimatePresence>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-[#171717] px-4 py-2.5 text-xs font-medium text-[#F5F5F5] shadow-lg transition-colors hover:border-[#3B82F6]"
          aria-expanded={open}
        >
          <MessageSquare className="h-4 w-4 text-[#3B82F6]" />
          <span className="whitespace-nowrap">Ask AI</span>
        </button>
      </div>
    </div>
  );
}
