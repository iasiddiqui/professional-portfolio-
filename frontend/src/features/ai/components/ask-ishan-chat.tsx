'use client';

import { Loader2, RotateCcw, Send, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ChatMessageContent } from '@/features/ai/components/chat-message-content';
import { useAskIshan } from '@/features/ai/hooks/use-ai-mutations';
import type { ChatMessage } from '@/features/ai/types/ai.types';
import { cn } from '@/lib/utils';

const STARTER_PROMPTS = [
  "Summarize Ishan's 2+ years of experience",
  'Show featured GitHub projects & live demos',
  'What is his FastAPI, Next.js & AI stack?',
  'How can I hire or contact Ishan?',
  'Explain JWT + RBAC middleware best practices',
];

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  content:
    "Hi — I'm **Ask Ishan AI**. Ask me anything about Ishan's 2+ years of experience, GitHub projects, live demos, skills, or certifications — or ask general React, Next.js, FastAPI, and backend engineering questions.",
};

function createSessionId() {
  return crypto.randomUUID();
}

interface AskIshanChatProps {
  className?: string;
  onClose?: () => void;
}

export function AskIshanChat({ className, onClose }: AskIshanChatProps = {}) {
  const [sessionId, setSessionId] = useState(createSessionId);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);

  const askMutation = useAskIshan();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback((behavior: ScrollBehavior = 'smooth') => {
    messagesEndRef.current?.scrollIntoView({ behavior, block: 'end' });
  }, []);

  useEffect(() => {
    scrollToBottom();
    const frame = requestAnimationFrame(() => scrollToBottom('instant'));
    return () => cancelAnimationFrame(frame);
  }, [messages, askMutation.isPending, scrollToBottom]);

  const canSend = input.trim().length > 0 && !askMutation.isPending;

  const resetChat = () => {
    if (askMutation.isPending) return;
    setSessionId(createSessionId());
    setMessages([WELCOME_MESSAGE]);
    setInput('');
  };

  const submitMessage = async (message: string) => {
    const trimmed = message.trim();
    if (!trimmed || askMutation.isPending) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');

    try {
      const result = await askMutation.mutateAsync({ message: trimmed, sessionId });
      setMessages((prev) => [
        ...prev,
        { id: result.id, role: 'assistant', content: result.reply },
      ]);
    } catch (error) {
      const messageText =
        error instanceof Error ? error.message : 'Failed to get a response';
      toast.error(messageText);
      setMessages((prev) => [
        ...prev,
        {
          id: `error-${Date.now()}`,
          role: 'assistant',
          content: `I couldn't reach the AI service right now (${messageText}). You can try again in a moment or reach Ishan directly at **ishansiddiqui011@gmail.com**.`,
        },
      ]);
    }
  };

  return (
    <div
      className={cn(
        'glass-panel flex h-[min(720px,calc(100vh-12rem))] flex-col overflow-hidden rounded-2xl',
        className
      )}
    >
      <div className="flex items-center justify-between gap-3 border-b border-border bg-card/80 px-5 py-4 backdrop-blur-xl">
        <div className="min-w-0 flex-1">
          <p className="font-medium text-foreground">Ask Ishan AI</p>
          <p className="text-xs text-muted-foreground">
            Live portfolio context · General engineering help
          </p>
        </div>
        <div className="flex items-center gap-1">
          {messages.length > 1 ? (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-8 w-8 shrink-0 text-muted-foreground hover:text-foreground"
              aria-label="Reset conversation"
              title="Reset conversation"
              onClick={resetChat}
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Button>
          ) : null}
          {onClose ? (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="h-8 w-8 shrink-0"
              aria-label="Close chat"
              onClick={onClose}
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </Button>
          ) : null}
        </div>
      </div>

      <div
        className="min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-5 sm:px-5"
        aria-live="polite"
        aria-relevant="additions"
      >
        {messages.map((message) => (
          <div
            key={message.id}
            className={cn('flex', message.role === 'user' ? 'justify-end' : 'justify-start')}
          >
            <div
              className={cn(
                'max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed sm:max-w-[85%]',
                message.role === 'user'
                  ? 'bg-accent text-accent-foreground'
                  : 'border border-border bg-secondary/80 text-foreground backdrop-blur-md'
              )}
            >
              {message.role === 'assistant' ? (
                <ChatMessageContent content={message.content} />
              ) : (
                message.content
              )}
            </div>
          </div>
        ))}

        {askMutation.isPending ? (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin text-accent" />
            Thinking...
          </div>
        ) : null}
        <div ref={messagesEndRef} className="h-px shrink-0" aria-hidden />
      </div>

      {messages.length <= 1 ? (
        <div className="flex flex-wrap gap-2 border-t border-border bg-card/60 px-4 py-3 sm:px-5">
          {STARTER_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => void submitMessage(prompt)}
              className="rounded-lg border border-border bg-secondary/60 px-3 py-1.5 text-left text-xs text-foreground transition-colors hover:border-accent/50 hover:bg-secondary"
            >
              {prompt}
            </button>
          ))}
        </div>
      ) : null}

      <form
        className="flex gap-3 border-t border-border bg-card/70 p-4 backdrop-blur-xl"
        onSubmit={(event) => {
          event.preventDefault();
          void submitMessage(input);
        }}
      >
        <Textarea
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Ask about Ishan's experience, projects, stack, or dev questions..."
          rows={2}
          className="min-h-[52px] resize-none bg-background/80 text-foreground"
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.shiftKey) {
              event.preventDefault();
              void submitMessage(input);
            }
          }}
        />
        <Button type="submit" variant="accent" disabled={!canSend} className="self-end">
          {askMutation.isPending ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Send className="h-4 w-4" strokeWidth={1.5} />
          )}
        </Button>
      </form>
    </div>
  );
}
