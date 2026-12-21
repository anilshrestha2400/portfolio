export const OPEN_CHAT_EVENT = "portfolio:open-chat";

export function openChat(prompt?: string) {
  window.dispatchEvent(new CustomEvent(OPEN_CHAT_EVENT, { detail: { prompt } }));
}
