import { useState, useEffect, useRef } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Send, LogOut, Search, Shield, Users, MessageSquare, Loader2, ArrowLeft } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useMessages, type Conversation } from "@/lib/messages";
import { Toaster } from "@/components/ui/sonner";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [{ title: "Admin — Messagerie WR DEMARCHE" }],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@500;600;700;800&display=swap",
      },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { conversations, getMessages, sendMessage, markRead, totalAdminUnread } = useMessages();
  const [selected, setSelected] = useState<Conversation | null>(null);
  const [text, setText] = useState("");
  const [search, setSearch] = useState("");
  const [sending, setSending] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!user) navigate({ to: "/login" });
    if (user && user.role !== "admin") navigate({ to: "/messages" });
  }, [user, navigate]);

  if (!user || user.role !== "admin") return null;

  const msgs = selected ? getMessages(selected.id) : [];

  useEffect(() => {
    if (selected) markRead(selected.id, "admin");
  }, [selected?.id, msgs.length]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs.length]);

  const handleSend = async () => {
    if (!text.trim() || !selected) return;
    setSending(true);
    sendMessage(selected.id, "admin-1", "Support WR DEMARCHE", "admin", text.trim());
    setText("");
    setSending(false);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); handleSend(); }
  };

  const formatTime = (d: Date) =>
    d.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });

  const formatDate = (d?: Date) => {
    if (!d) return "";
    const now = new Date();
    if (d.toDateString() === now.toDateString()) return formatTime(d);
    return d.toLocaleDateString("fr-FR", { day: "numeric", month: "short" });
  };

  const initials = (name: string) =>
    name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);

  const filtered = conversations.filter(
    (c) =>
      c.userName.toLowerCase().includes(search.toLowerCase()) ||
      c.userEmail.toLowerCase().includes(search.toLowerCase()),
  );

  const unread = totalAdminUnread();

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* ── Top bar ──────────────────────────────────────────── */}
      <header className="border-b border-border bg-background/90 backdrop-blur-md shrink-0">
        <div className="px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="p-2 rounded-full hover:bg-accent transition-colors text-muted-foreground">
              <ArrowLeft size={16} />
            </Link>
            <div className="h-8 w-8 rounded-lg bg-gradient-primary grid place-items-center text-primary-foreground shadow-soft">
              <Shield size={16} />
            </div>
            <div>
              <div className="font-display font-semibold text-foreground text-sm">Admin — Messagerie</div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-wider">WR DEMARCHE</div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Stats */}
            <div className="hidden md:flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Users size={14} />
                <span>{conversations.length} conversations</span>
              </div>
              {unread > 0 && (
                <div className="flex items-center gap-1.5 text-primary font-medium">
                  <MessageSquare size={14} />
                  <span>{unread} non lu{unread > 1 ? "s" : ""}</span>
                </div>
              )}
            </div>
            <button
              onClick={() => { logout(); navigate({ to: "/" }); }}
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <LogOut size={15} />
              <span className="hidden sm:inline">Déconnexion</span>
            </button>
          </div>
        </div>
      </header>

      {/* ── Main layout ──────────────────────────────────────── */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className={`${selected ? "hidden md:flex" : "flex"} w-full md:w-80 flex-col border-r border-border shrink-0`}>
          {/* Search */}
          <div className="p-4 border-b border-border">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Rechercher..."
                className="w-full h-9 pl-8 pr-3 rounded-xl bg-muted border-0 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>

          {/* Conversation list */}
          <div className="flex-1 overflow-y-auto">
            {filtered.length === 0 && (
              <div className="p-6 text-center text-sm text-muted-foreground">
                Aucune conversation
              </div>
            )}
            {filtered.map((conv) => (
              <button
                key={conv.id}
                onClick={() => setSelected(conv)}
                className={`w-full text-left px-4 py-4 flex items-center gap-3 hover:bg-accent transition-colors border-b border-border/50 ${
                  selected?.id === conv.id ? "bg-primary/8 border-l-2 border-l-primary" : ""
                }`}
              >
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 grid place-items-center text-primary font-bold text-sm shrink-0">
                  {initials(conv.userName)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-foreground text-sm truncate">{conv.userName}</span>
                    <span className="text-[10px] text-muted-foreground ml-2 shrink-0">
                      {formatDate(conv.lastAt)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-0.5">
                    <span className="text-xs text-muted-foreground truncate">{conv.lastMessage || "Nouvelle conversation"}</span>
                    {conv.unreadCount > 0 && (
                      <span className="ml-2 h-5 w-5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold grid place-items-center shrink-0">
                        {conv.unreadCount}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </aside>

        {/* Chat panel */}
        <div className={`${!selected ? "hidden md:flex" : "flex"} flex-1 flex-col`}>
          {!selected ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
              <div className="h-16 w-16 rounded-2xl bg-primary/10 grid place-items-center mb-4">
                <MessageSquare className="text-primary" size={28} />
              </div>
              <h2 className="font-display font-semibold text-foreground text-lg">
                Sélectionnez une conversation
              </h2>
              <p className="mt-2 text-muted-foreground text-sm max-w-xs">
                Choisissez une conversation dans la liste pour commencer à répondre.
              </p>
            </div>
          ) : (
            <>
              {/* Chat header */}
              <div className="px-6 h-16 border-b border-border flex items-center gap-3 shrink-0 bg-background">
                <button
                  className="md:hidden p-2 rounded-full hover:bg-accent transition-colors text-muted-foreground"
                  onClick={() => setSelected(null)}
                >
                  <ArrowLeft size={16} />
                </button>
                <div className="h-9 w-9 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 grid place-items-center text-primary font-bold text-sm">
                  {initials(selected.userName)}
                </div>
                <div>
                  <div className="font-semibold text-foreground text-sm">{selected.userName}</div>
                  <div className="text-xs text-muted-foreground">{selected.userEmail}</div>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
                {msgs.length === 0 && (
                  <div className="text-center text-sm text-muted-foreground py-8">
                    Aucun message pour l'instant.
                  </div>
                )}
                {msgs.map((msg) => {
                  const isAdmin = msg.senderRole === "admin";
                  return (
                    <div key={msg.id} className={`flex gap-2.5 ${isAdmin ? "flex-row-reverse" : ""} animate-fade-up`}>
                      <div className={`h-8 w-8 rounded-full grid place-items-center text-xs font-bold shrink-0 mt-0.5 ${
                        isAdmin
                          ? "bg-gradient-primary text-primary-foreground shadow-soft"
                          : "bg-primary/15 text-primary"
                      }`}>
                        {isAdmin ? "WR" : initials(msg.senderName)}
                      </div>
                      <div className={`max-w-[70%] flex flex-col gap-1 ${isAdmin ? "items-end" : "items-start"}`}>
                        <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                          isAdmin
                            ? "bg-gradient-primary text-primary-foreground rounded-tr-sm shadow-soft"
                            : "bg-card border border-border text-foreground rounded-tl-sm"
                        }`}>
                          {msg.text}
                        </div>
                        <span className="text-[10px] text-muted-foreground mx-1">
                          {formatTime(new Date(msg.timestamp))}
                        </span>
                      </div>
                    </div>
                  );
                })}
                <div ref={bottomRef} />
              </div>

              {/* Input */}
              <div className="border-t border-border px-4 py-3 flex items-end gap-3 shrink-0 bg-background">
                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  onKeyDown={onKey}
                  placeholder="Répondre..."
                  rows={1}
                  className="flex-1 resize-none bg-card border border-border rounded-2xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-shadow max-h-32 overflow-y-auto"
                />
                <button
                  onClick={handleSend}
                  disabled={!text.trim() || sending}
                  className="h-11 w-11 rounded-full bg-gradient-primary text-primary-foreground grid place-items-center shadow-soft hover:opacity-90 transition-opacity disabled:opacity-40 shrink-0"
                >
                  {sending ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
      <Toaster richColors position="top-center" />
    </div>
  );
}
