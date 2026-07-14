import { createContext, useContext, useState, type ReactNode } from "react";

export type Message = {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  senderRole: "user" | "admin";
  text: string;
  timestamp: Date;
  read: boolean;
};

export type Conversation = {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  lastMessage?: string;
  lastAt?: Date;
  unreadCount: number;
};

type MessagesContextType = {
  conversations: Conversation[];
  messages: Message[];
  getConversation: (userId: string, userName: string, userEmail: string) => Conversation;
  getMessages: (conversationId: string) => Message[];
  sendMessage: (conversationId: string, senderId: string, senderName: string, senderRole: "user" | "admin", text: string) => void;
  markRead: (conversationId: string, viewerRole: "user" | "admin") => void;
  totalAdminUnread: () => number;
};

const MessagesContext = createContext<MessagesContextType | null>(null);

// ─── Seed demo messages ────────────────────────────────────────────────────
const seedConversations: Conversation[] = [
  {
    id: "conv-demo",
    userId: "demo-user",
    userName: "Yasmine Benali",
    userEmail: "yasmine@exemple.com",
    lastMessage: "Bonjour, j'ai une question sur mon dossier Campus France.",
    lastAt: new Date(Date.now() - 1000 * 60 * 30),
    unreadCount: 1,
  },
];

const seedMessages: Message[] = [
  {
    id: "msg-1",
    conversationId: "conv-demo",
    senderId: "demo-user",
    senderName: "Yasmine Benali",
    senderRole: "user",
    text: "Bonjour, j'ai une question sur mon dossier Campus France.",
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
    read: false,
  },
];

export function MessagesProvider({ children }: { children: ReactNode }) {
  const [conversations, setConversations] = useState<Conversation[]>(seedConversations);
  const [messages, setMessages] = useState<Message[]>(seedMessages);

  const getConversation = (userId: string, userName: string, userEmail: string): Conversation => {
    const existing = conversations.find((c) => c.userId === userId);
    if (existing) return existing;
    const newConv: Conversation = {
      id: `conv-${userId}`,
      userId,
      userName,
      userEmail,
      unreadCount: 0,
    };
    setConversations((prev) => [...prev, newConv]);
    return newConv;
  };

  const getMessages = (conversationId: string): Message[] =>
    messages.filter((m) => m.conversationId === conversationId);

  const sendMessage = (
    conversationId: string,
    senderId: string,
    senderName: string,
    senderRole: "user" | "admin",
    text: string,
  ) => {
    const now = new Date();
    const msg: Message = {
      id: `msg-${Date.now()}`,
      conversationId,
      senderId,
      senderName,
      senderRole,
      text,
      timestamp: now,
      read: false,
    };
    setMessages((prev) => [...prev, msg]);
    setConversations((prev) =>
      prev.map((c) =>
        c.id === conversationId
          ? {
              ...c,
              lastMessage: text,
              lastAt: now,
              unreadCount: c.unreadCount + (senderRole === "user" ? 1 : 0),
            }
          : c,
      ),
    );
  };

  const markRead = (conversationId: string, viewerRole: "user" | "admin") => {
    setMessages((prev) =>
      prev.map((m) =>
        m.conversationId === conversationId && m.senderRole !== viewerRole
          ? { ...m, read: true }
          : m,
      ),
    );
    if (viewerRole === "admin") {
      setConversations((prev) =>
        prev.map((c) => (c.id === conversationId ? { ...c, unreadCount: 0 } : c)),
      );
    }
  };

  const totalAdminUnread = () =>
    conversations.reduce((sum, c) => sum + c.unreadCount, 0);

  return (
    <MessagesContext.Provider
      value={{ conversations, messages, getConversation, getMessages, sendMessage, markRead, totalAdminUnread }}
    >
      {children}
    </MessagesContext.Provider>
  );
}

export function useMessages() {
  const ctx = useContext(MessagesContext);
  if (!ctx) throw new Error("useMessages must be used within MessagesProvider");
  return ctx;
}
