import { create } from "zustand";
import { persist } from "zustand/middleware";
import { requestReply } from "@/api/chat";
import type { Conversation, StudyDoc } from "@/types/chat";

interface ChatState {
  conversations: Conversation[];
  activeId: string | null;
  draftDoc?: StudyDoc;
  pending: string[];
  /** Metadata of attached PDFs, for switching between them. */
  docs: StudyDoc[];
  rate: (conversationId: string, messageId: string, value: "up" | "down") => void;
  select: (id: string | null) => void;
  remove: (id: string) => void;
  setDoc: (doc: StudyDoc | undefined, conversationId: string | null) => void;
  send: (text: string) => void;
  /** Answers the last user message, replacing any reply after it. */
  reply: (id: string) => Promise<void>;
}

const uid = () => Math.random().toString(36).slice(2, 10);

export const useChat = create<ChatState>()(
  persist(
    (set, get) => {
      const patch = (id: string, change: (c: Conversation) => Conversation) =>
        set((s) => ({ conversations: s.conversations.map((c) => (c.id === id ? change(c) : c)) }));

      return {
        conversations: [],
        activeId: null,
        pending: [],
        docs: [],
        rate: (id, messageId, value) =>
          patch(id, (c) => ({
            ...c,
            messages: c.messages.map((m) => (m.id === messageId ? { ...m, feedback: m.feedback === value ? undefined : value } : m)),
          })),
        select: (activeId) => set({ activeId, draftDoc: undefined }),
        remove: (id) =>
          set((s) => ({ conversations: s.conversations.filter((c) => c.id !== id), activeId: s.activeId === id ? null : s.activeId })),
        setDoc: (doc, id) => {
          if (doc && !get().docs.some((d) => d.id === doc.id)) set((s) => ({ docs: [doc, ...s.docs] }));
          if (id) patch(id, (c) => ({ ...c, doc }));
          else set({ draftDoc: doc });
        },
        send: (content) => {
          const { activeId, draftDoc } = get();
          const id = activeId ?? uid();
          if (!activeId) {
            const conversation = { id, title: content.slice(0, 40), messages: [], doc: draftDoc };
            set((s) => ({ conversations: [conversation, ...s.conversations], activeId: id, draftDoc: undefined }));
          }
          patch(id, (c) => ({ ...c, messages: [...c.messages, { id: uid(), role: "user", content }] }));
          void get().reply(id);
        },
        reply: async (id) => {
          const conversation = get().conversations.find((c) => c.id === id);
          if (!conversation || get().pending.includes(id)) return;
          const end = conversation.messages.map((m) => m.role).lastIndexOf("user") + 1;
          const history = conversation.messages.slice(0, end);
          set((s) => ({ pending: [...s.pending, id] }));
          try {
            const answer = await requestReply(history, conversation.doc);
            patch(id, (c) => ({ ...c, messages: [...history, { id: uid(), role: "assistant", ...answer }] }));
          } catch {
            // The unanswered (or previous) message stays; the UI offers a retry.
            patch(id, (c) => ({ ...c, messages: history }));
          } finally {
            set((s) => ({ pending: s.pending.filter((p) => p !== id) }));
          }
        },
      };
    },
    { name: "learnova.chat", partialize: ({ conversations, activeId, docs }) => ({ conversations, activeId, docs }) },
  ),
);
