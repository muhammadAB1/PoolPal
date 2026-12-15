import type { AskContext, Chat, ChatMessage, ChatSummary } from '@/data/askPoolTonic';
import { supabase } from '@/lib/Supabase';
import { fetch } from 'expo/fetch';

/**
 * Ask PoolTonic chats in Supabase: the ask_chats and ask_messages tables,
 * and the ask-pool-tonic function that answers questions.
 * RLS only lets a user reach their own chats, so these calls never pass a user id.
 */

type MessageRow = {
  id: string;
  role: ChatMessage['role'];
  text: string;
  suggestions: string[] | null;
  product_ids: string[] | null;
};

type ChatRow = {
  id: string;
  title: string;
  updated_at: string;
  ask_messages: MessageRow[];
};

function toMessage(row: MessageRow): ChatMessage {
  return {
    id: row.id,
    role: row.role,
    text: row.text,
    suggestions: row.suggestions ?? undefined,
    productIds: row.product_ids ?? undefined,
  };
}

/** Removes characters that have a meaning in a Supabase filter, so a search like "pH (7.9)" still works. */
function searchWords(query: string) {
  return query.replace(/[%_,()"\\*]/g, ' ').replace(/\s+/g, ' ').trim();
}

/**
 * The pool's chats, newest first. `query` matches the chat's name or any message in it.
 * `limit` returns only the newest few; `total` is how many matched before the limit.
 */
export async function fetchChats({ poolId, query = '', limit }: { poolId: string; query?: string; limit?: number }) {
  let request = supabase
    .from('ask_chats')
    .select('id, title, updated_at, ask_messages(id, role, text, suggestions)', { count: 'exact' })
    .eq('pool_id', poolId)
    .order('updated_at', { ascending: false })
    // Only the newest message of each chat, for the preview line.
    .order('created_at', { referencedTable: 'ask_messages', ascending: false })
    .limit(1, { referencedTable: 'ask_messages' });

  const words = searchWords(query);
  if (words) {
    // Chats with a matching message, then chats whose name or messages match.
    const { data: matches, error } = await supabase
      .from('ask_messages')
      .select('chat_id')
      .ilike('text', `%${words}%`)
      .limit(500);
    if (error) throw error;
    const chatIds = [...new Set(matches.map((match) => match.chat_id as string))];
    request = request.or(
      chatIds.length ? `title.ilike.%${words}%,id.in.(${chatIds.join(',')})` : `title.ilike.%${words}%`,
    );
  }
  if (limit) request = request.limit(limit);

  const { data, count, error } = await request;
  if (error) throw error;

  const chats: ChatSummary[] = (data as ChatRow[]).map((chat) => {
    const last = chat.ask_messages[0];
    return {
      id: chat.id,
      title: chat.title,
      lastMessage: last ? { role: last.role, text: last.text } : null,
      updatedAt: Date.parse(chat.updated_at),
    };
  });
  return { chats, total: count ?? chats.length };
}

/** One chat with all its messages, oldest first, or null if it doesn't exist (for example, it was deleted). */
export async function fetchChat(chatId: string): Promise<Chat | null> {
  const { data, error } = await supabase
    .from('ask_chats')
    .select('id, title, updated_at, ask_messages(id, role, text, suggestions, product_ids)')
    .eq('id', chatId)
    .order('created_at', { referencedTable: 'ask_messages', ascending: true })
    .maybeSingle();
  // 22P02: the link has an id that isn't a valid chat id, so there is no such chat.
  if (error?.code === '22P02') return null;
  if (error) throw error;
  if (!data) return null;

  const chat = data as ChatRow;
  return {
    id: chat.id,
    title: chat.title,
    messages: chat.ask_messages.map(toMessage),
    updatedAt: Date.parse(chat.updated_at),
  };
}

/** Removes a chat for good. Its messages go with it. */
export async function deleteChat(chatId: string) {
  const { error } = await supabase.from('ask_chats').delete().eq('id', chatId);
  if (error) throw error;
}

type AskResult = { chatId: string; answer: ChatMessage };

/**
 * Asks PoolTonic a question. The function saves the question and answer.
 * With no chatId, it creates a new chat named after the question.
 * The answer streams in: `onText` gets the text written so far, as it grows.
 * `onStage` hears what happens after the text, e.g. 'products' while matching shop products are found.
 */
export async function askPoolTonic(
  request: {
    chatId: string | null;
    poolId: string;
    question: string;
    /** The chat's messages so far, so the function doesn't load them again. */
    history: { role: ChatMessage['role']; text: string }[];
    language: 'en' | 'es';
    context: AskContext;
  },
  onText: (text: string) => void,
  onStage?: (stage: string) => void,
): Promise<AskResult> {
  // expo/fetch, not supabase.functions.invoke, because only it can read a response while it streams.
  const { data } = await supabase.auth.getSession();
  const response = await fetch(`${process.env.EXPO_PUBLIC_SUPABASE_URL}/functions/v1/ask-pool-tonic`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: process.env.EXPO_PUBLIC_SUPABASE_KEY!,
      Authorization: `Bearer ${data.session?.access_token}`,
      // Run the function in the database's region, so its database calls are short.
      'x-region': 'us-east-1',
    },
    body: JSON.stringify(request),
  });
  if (!response.ok || !response.body) throw new Error(`ask-pool-tonic failed (${response.status})`);

  // One JSON object per line: { text } while the answer is written, maybe { stage }, then { chatId, answer } at the end.
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let result: AskResult | null = null;
  while (true) {
    const { done, value } = await reader.read();
    buffer += done ? decoder.decode() : decoder.decode(value, { stream: true });
    const lines = buffer.split('\n');
    buffer = done ? '' : (lines.pop() ?? '');
    for (const line of lines) {
      if (!line.trim()) continue;
      const event: { text?: string; stage?: string } & Partial<AskResult> = JSON.parse(line);
      if (event.chatId && event.answer) result = { chatId: event.chatId, answer: event.answer };
      else if (event.text) onText(event.text);
      else if (event.stage) onStage?.(event.stage);
    }
    if (done) break;
  }
  if (!result) throw new Error('ask-pool-tonic sent no answer');
  return result;
}
