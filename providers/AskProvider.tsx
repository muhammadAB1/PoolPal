import { newMessageId, type Chat, type ChatMessage } from '@/data/askPoolTonic';
import { sampleChats, sampleReply } from '@/data/askPoolTonicMock';
import { useAuth } from '@/providers/AuthProvider';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

type AskContextValue = {
  /** This session's chats, newest first. */
  chats: Chat[];
  /** Ids of the chats waiting for an answer. */
  sendingIds: string[];
  /** Starts a new chat with its first question and returns the new chat's id. */
  startChat: (question: string) => string;
  /** Adds a question to an existing chat and asks PoolTonic. */
  ask: (chatId: string, question: string) => void;
  /** Sends a question that failed again. */
  retry: (chatId: string, failed: ChatMessage) => void;
};

const AskContext = createContext<AskContextValue | undefined>(undefined);

/**
 * One shared box for the user's Ask PoolTonic chats.
 *
 * Mounted in the root layout, so chats stay while the app is open (even after leaving Ask)
 * and are gone when it closes. Nothing is saved to the phone or to Supabase yet.
 * Answers come from sample data (data/askPoolTonicMock.ts) until the Supabase function exists.
 */
export function AskProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const userId = user?.id ?? null;

  const [chats, setChats] = useState<Chat[]>(sampleChats);
  const [sendingIds, setSendingIds] = useState<string[]>([]);

  // Signing out, or a different user signing in, starts a fresh list.
  useEffect(() => {
    setChats(sampleChats());
    setSendingIds([]);
  }, [userId]);

  const updateChat = (chatId: string, change: (chat: Chat) => Chat) => {
    setChats((current) => current.map((chat) => (chat.id === chatId ? change(chat) : chat)));
  };

  /** Asks PoolTonic one question and adds the answer, or marks the question "Not sent". */
  const requestAnswer = async (chatId: string, question: ChatMessage) => {
    setSendingIds((ids) => [...ids, chatId]);
    try {
      const answer = await sampleReply(question.text);
      updateChat(chatId, (chat) => ({ ...chat, messages: [...chat.messages, answer], updatedAt: Date.now() }));
    } catch {
      updateChat(chatId, (chat) => ({
        ...chat,
        messages: chat.messages.map((message) => (message.id === question.id ? { ...message, failed: true } : message)),
      }));
    } finally {
      setSendingIds((ids) => ids.filter((id) => id !== chatId));
    }
  };

  const startChat = (text: string) => {
    const question: ChatMessage = { id: newMessageId(), role: 'user', text: text.trim() };
    const chat: Chat = { id: newMessageId(), title: question.text, messages: [question], updatedAt: Date.now() };
    setChats((current) => [chat, ...current]);
    void requestAnswer(chat.id, question);
    return chat.id;
  };

  const ask = (chatId: string, text: string) => {
    const question = text.trim();
    if (!question || sendingIds.includes(chatId)) return;
    const message: ChatMessage = { id: newMessageId(), role: 'user', text: question };
    updateChat(chatId, (chat) => ({ ...chat, messages: [...chat.messages, message], updatedAt: Date.now() }));
    void requestAnswer(chatId, message);
  };

  // A failed question moves to the bottom so its answer lands right under it.
  const retry = (chatId: string, failed: ChatMessage) => {
    if (sendingIds.includes(chatId)) return;
    const message: ChatMessage = { ...failed, failed: false };
    updateChat(chatId, (chat) => ({
      ...chat,
      messages: [...chat.messages.filter((item) => item.id !== failed.id), message],
      updatedAt: Date.now(),
    }));
    void requestAnswer(chatId, message);
  };

  const newestFirst = [...chats].sort((a, b) => b.updatedAt - a.updatedAt);

  return (
    <AskContext.Provider value={{ chats: newestFirst, sendingIds, startChat, ask, retry }}>
      {children}
    </AskContext.Provider>
  );
}

export function useAsk() {
  const context = useContext(AskContext);

  if (context === undefined) {
    throw new Error('useAsk must be used within an AskProvider');
  }

  return context;
}
