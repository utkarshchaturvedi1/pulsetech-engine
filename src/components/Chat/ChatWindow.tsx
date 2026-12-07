"use client";

import { useEffect, useRef, useState } from "react";
import ChatInput from "./ChatInput";
import ChatMessage, { ChatMessageData } from "./ChatMessage";

type ChatWindowProps = {
  initialMessage?: string;
  assistantMessages?: string[];
  placeholder?: string;
  disabled?: boolean;
  statusSlot?: React.ReactNode;
  queueReplies?: boolean;
  onUserMessage?: (message: string) => Promise<string> | string;
};

export default function ChatWindow({
  initialMessage,
  assistantMessages = [],
  placeholder = "Type your message...",
  disabled = false,
  statusSlot,
  onUserMessage,
  queueReplies = false,
}: ChatWindowProps) {
  const [messages, setMessages] = useState<ChatMessageData[]>([]);
  const [pending, setPending] = useState(0);
  const typing = pending > 0;
  const replyQueue = useRef<Promise<void>>(Promise.resolve());

  const listRef = useRef<HTMLDivElement>(null);
  const addedMessages = useRef(0);

  useEffect(() => {
    if (!initialMessage) return;

    // Intentional mount/update sync: the supplied greeting initializes this thread.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMessages([
      {
        id: crypto.randomUUID(),
        role: "assistant",
        content: initialMessage,
      },
    ]);

    addedMessages.current = 0;
  }, [initialMessage]);

  useEffect(() => {
    if (assistantMessages.length <= addedMessages.current) return;

    const newMessages = assistantMessages
      .slice(addedMessages.current)
      .map((content) => ({
        id: crypto.randomUUID(),
        role: "assistant" as const,
        content,
      }));

    addedMessages.current = assistantMessages.length;

    setMessages((prev) => [...prev, ...newMessages]);
  }, [assistantMessages]);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    list.scrollTop = list.scrollHeight;
  }, [messages, typing, statusSlot]);

  async function handleSend(text: string) {
    if (disabled) return;

    const userMessage: ChatMessageData = {
      id: crypto.randomUUID(),
      role: "user",
      content: text,
    };

    setMessages((prev) => [...prev, userMessage]);

    setPending((count) => count + 1);

    const respond = async () => {
      try {
        const reply = await onUserMessage?.(text) ||
          "Thank you. This is a temporary response until OpenAI is connected.";
        setMessages((prev) => [...prev, {
          id: crypto.randomUUID(),
          role: "assistant",
          content: reply,
        }]);
      } catch {
        setMessages((prev) => [...prev, {
          id: crypto.randomUUID(),
          role: "assistant",
          content: "I couldn’t process that message. Please try again.",
        }]);
      } finally {
        setPending((count) => count - 1);
      }
    };

    if (queueReplies) {
      replyQueue.current = replyQueue.current.then(respond);
      await replyQueue.current;
    } else {
      await respond();
    }
  }

  return (
    <div
      data-chat-window
      className="flex h-full min-h-0 min-w-0 flex-col overflow-hidden bg-[#F7F8FA]"
    >
      <div
        ref={listRef}
        data-chat-messages
        className="min-h-0 min-w-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-auto px-4 py-4 sm:px-5"
      >
        {messages.map((message) => (
          <ChatMessage
            key={message.id}
            message={message}
          />
        ))}

        {typing && (
          <div className="mb-3.5 flex justify-start">
            <div className="rounded-[18px] rounded-bl-md border border-slate-200/90 bg-white px-4 py-2.5 text-sm text-slate-500 shadow-sm">
              {queueReplies ? pending > 1 ? "Saving your changes in order..." : "Saving your changes..." : "Typing..."}
            </div>
          </div>
        )}
      </div>

      {statusSlot ? (
        <div className="shrink-0 border-t border-slate-200/60 bg-[#F7F8FA] px-4 pb-2 pt-1 sm:px-5">
          {statusSlot}
        </div>
      ) : null}

      <div className="shrink-0 flex-none" data-chat-input>
        <ChatInput
          placeholder={placeholder}
          disabled={disabled}
          onSend={handleSend}
        />
      </div>
    </div>
  );
}
