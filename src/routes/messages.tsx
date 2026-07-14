import { useState, useEffect, useRef } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Send, ArrowLeft, LogOut, Shield, Loader2 } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useMessages } from "@/lib/messages";
import { Toaster } from "@/components/ui/sonner";

export const Route = createFileRoute("/messages")({
  head: () => ({
    meta: [
      { title: "Messagerie — WR DEMARCHE" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@500;600;700;800&display=swap",
      },
    ],
  }),
  component: MessagesPage,
});

function MessagesPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { getConversation, getMessages, sendMessage, markRead } = useMessages();
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Redirect if not logged in
  useEffect(() => {
    if (!user) navigate({ to: "/login" });
    if (user?.role === "admin") navigate({ to: "/admin" });
  }, [user, navigate]);

  if (!user || user.role === "admin") return null;

  const conv = getConversation(user.id, `${user.firstName} ${user.lastName}`, user.email);
  const msgs = getMessages(conv.id);

  // Mark messages as read when opening
  useEffect(() => {
    markRead(conv.id, "user");
  }, [conv.id, msgs.length]);

  // Scroll to bottom on new message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs.length]);

  // Simulate admin auto-reply (first message only)
  const handleSend = async () => {
    if (!text.trim()) return;
    setSending(true);
    const msgText = text;
    setText("");
    sendMessage(conv.id, user.id, `${user.firstName} ${user.lastName}`, "user", msgText);
    setSending(false);

    // Auto-reply from admin after 1.5s if it's the first user message
    if (msgs.filter((m) => m.senderRole === "user").length === 0) {
      setTimeout(() => {
        sendMessage(
          conv.id,
          "admin-1",
          "Support WR DEMARCHE",
          "admin",
          "Bonjour ! Merci de nous avoir contactés. Un conseiller va vous répondre sous peu. 🙂",
        );
      }, 1500);
    }
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const formatTime = (d: Date) =>
    d.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });

  const initials = (name: string) =>
    name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* ── Top bar ──────────────────────────────────────────────── */}
      <header className="fixed top-0 inset-x-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="p-2 rounded-full hover:bg-accent transition-colors text-muted-foreground">
              <ArrowLeft size={18} />
            </Link>
            <div className="h-9 w-9 rounded-full bg-gradient-primary grid place-items-center text-primary-foreground font-bold text-xs shadow-soft">
              WR
            </div>
            <div>
              <div className="font-semibold text-foreground text-sm">Support WR DEMARCHE</div>
              <div className="flex items-center gap-1 text-xs text-emerald-500">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 inline-block" />
                En ligne
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
              <div className="h-7 w-7 rounded-full bg-primary/15 grid place-items-center text-primary font-bold text-xs">
                {initials(`${user.firstName} ${user.lastName}`)}
              </div>
              <span>{user.firstName}</span>
            </div>
            <button
              onClick={() => { logout(); navigate({ to: "/" }); }}
              className="p-2 rounded-full hover:bg-accent transition-colors text-muted-foreground"
              title="Se déconnecter"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </header>

      {/* ── Messages area ─────────────────────────────────────────── */}
      <main className="flex-1 pt-20 pb-24 max-w-3xl mx-auto w-full px-4">
        {/* Welcome banner */}
        <div className="my-6 flex flex-col items-center text-center">
          <div className="h-14 w-14 rounded-2xl bg-gradient-primary grid place-items-center text-primary-foreground shadow-elegant mb-3">
            <Shield size={24} />
          </div>
          <p className="text-sm text-muted-foreground max-w-xs">
            Bienvenue dans votre espace de messagerie sécurisé avec l'équipe WR DEMARCHE.
          </p>
        </div>

        {/* Date separator */}
        {msgs.length > 0 && (
          <div className="flex items-center gap-3 my-4">
            <div className="flex-1 h-px bg-border" />
            <span className="text-[11px] text-muted-foreground uppercase tracking-wider">
              {new Date(msgs[0].timestamp).toLocaleDateString("fr-FR", { day: "numeric", month: "long" })}
            </span>
            <div className="flex-1 h-px bg-border" />
          </div>
        )}

        {/* Messages */}
        <div className="space-y-3">
          {msgs.map((msg) => {
            const isMe = msg.senderId === user.id;
            return (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${isMe ? "flex-row-reverse" : ""} animate-fade-up`}
              >
                {!isMe && (
                  <div className="h-8 w-8 rounded-full bg-gradient-primary grid place-items-center text-primary-foreground text-xs font-bold shrink-0 shadow-soft mt-0.5">
                    WR
                  </div>
                )}
                <div className={`max-w-[75%] ${isMe ? "items-end" : "items-start"} flex flex-col gap-1`}>
                  {!isMe && (
                    <span className="text-[11px] text-muted-foreground ml-1">{msg.senderName}</span>
                  )}
                  <div
                    className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                      isMe
                        ? "bg-gradient-primary text-primary-foreground rounded-tr-sm shadow-soft"
                        : "bg-card border border-border text-foreground rounded-tl-sm shadow-soft"
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[10px] text-muted-foreground mx-1">
                    {formatTime(new Date(msg.timestamp))}
                    {isMe && <span className="ml-1 text-primary">✓</span>}
                  </span>
                </div>
              </div>
            );
          })}
          {msgs.length === 0 && (
            <p className="text-center text-sm text-muted-foreground py-8">
              Envoyez votre premier message à notre équipe !
            </p>
          )}
        </div>
        <div ref={bottomRef} />
      </main>

      {/* ── Input bar ─────────────────────────────────────────────── */}
      <div className="fixed bottom-0 inset-x-0 border-t border-border bg-background/95 backdrop-blur-md">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-end gap-3">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={onKey}
            placeholder="Écrivez votre message..."
            rows={1}
            className="flex-1 resize-none bg-card border border-border rounded-2xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1 focus:ring-offset-background transition-shadow max-h-32 overflow-y-auto"
          />
          <button
            onClick={handleSend}
            disabled={!text.trim() || sending}
            className="h-11 w-11 rounded-full bg-gradient-primary text-primary-foreground grid place-items-center shadow-soft hover:opacity-90 transition-opacity disabled:opacity-40 shrink-0"
          >
            {sending ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
          </button>
        </div>
      </div>
      <Toaster richColors position="top-center" />
    </div>
  );
}
