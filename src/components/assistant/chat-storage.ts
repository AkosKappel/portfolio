import type { Chat } from "@/lib/assistant";

// Chats stay in this browser, so the visitor can come back to them on /chat. Each tab remembers
// which chat it shows, so the floating chat and /chat continue the same conversation. Every
// access is guarded: storage can be full or blocked, and the chat still works without it.
const CHATS_KEY = "assistant-chats";
const CURRENT_KEY = "assistant-chat";
const NOTICE_KEY = "assistant-notice-dismissed";

export function readChats(): Chat[] {
  try {
    const saved = JSON.parse(localStorage.getItem(CHATS_KEY) ?? "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export function writeChats(chats: Chat[]) {
  try {
    localStorage.setItem(CHATS_KEY, JSON.stringify(chats));
  } catch {
    // The chat goes on; it is just not kept for later.
  }
}

/** Makes `id` the chat this tab shows, and returns it. */
export function rememberChat(id: string) {
  try {
    sessionStorage.setItem(CURRENT_KEY, id);
  } catch {
    // Without storage a reload starts a new chat.
  }
  return id;
}

/** The chat this tab showed last, or a new one. */
export function currentChatId() {
  try {
    const id = sessionStorage.getItem(CURRENT_KEY);
    if (id) return id;
  } catch {
    // Falls through to a new chat.
  }
  return rememberChat(crypto.randomUUID());
}

export function noticeDismissed() {
  try {
    return localStorage.getItem(NOTICE_KEY) === "1";
  } catch {
    return false;
  }
}

export function dismissNotice() {
  try {
    localStorage.setItem(NOTICE_KEY, "1");
  } catch {
    // Blocked storage only means the notice shows again next time.
  }
}
