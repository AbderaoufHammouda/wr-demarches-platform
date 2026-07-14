import { useEffect, useState } from "react";
import { Menu, X, Sun, Moon, Languages, MessageSquare, LogOut, Shield } from "lucide-react";
import { Link, useNavigate } from "@tanstack/react-router";
import { useLang } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";
import { useAuth } from "@/lib/auth";
import { useMessages } from "@/lib/messages";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { lang, t, toggle: toggleLang } = useLang();
  const { theme, toggle: toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const { totalAdminUnread, getConversation, getMessages } = useMessages();
  const navigate = useNavigate();

  const links = [
    { href: "#about", label: t.nav.about },
    { href: "#services", label: t.nav.services },
    { href: "#why", label: t.nav.why },
    { href: "#testimonials", label: t.nav.testimonials },
    { href: "#contact", label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Count unread for current user
  const userUnread = user && user.role === "user"
    ? getMessages(getConversation(user.id, `${user.firstName} ${user.lastName}`, user.email).id)
        .filter((m) => m.senderRole === "admin" && !m.read).length
    : 0;

  const unreadCount = user?.role === "admin" ? totalAdminUnread() : userUnread;

  const initials = user
    ? `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase()
    : "";

  const messagesPath = user?.role === "admin" ? "/admin" : "/messages";

  const handleLogout = () => {
    logout();
    navigate({ to: "/" });
    setOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border shadow-soft"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 h-16 md:h-20 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-lg bg-gradient-primary grid place-items-center text-primary-foreground font-display font-bold text-sm shadow-soft">
            WR
          </div>
          <div className="leading-tight">
            <div className="font-display font-semibold text-foreground tracking-tight">
              WR DEMARCHE
            </div>
            <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              Campus France
            </div>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* ── Desktop right section ── */}
        <div className="hidden lg:flex items-center gap-2">
          <button
            onClick={toggleLang}
            aria-label="Toggle language"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/60 backdrop-blur-sm px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-accent transition-colors"
          >
            <Languages size={14} />
            {lang === "fr" ? "EN" : "FR"}
          </button>

          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="inline-flex items-center justify-center h-9 w-9 rounded-full border border-border bg-background/60 backdrop-blur-sm text-foreground hover:bg-accent transition-colors"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {user ? (
            /* Logged-in state */
            <div className="flex items-center gap-2 ml-1">
              {/* Messages icon with badge */}
              <Link
                to={messagesPath}
                className="relative inline-flex items-center justify-center h-9 w-9 rounded-full border border-border bg-background/60 backdrop-blur-sm text-foreground hover:bg-accent transition-colors"
                title={lang === "fr" ? "Messagerie" : "Messages"}
              >
                <MessageSquare size={16} />
                {unreadCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-primary text-primary-foreground text-[9px] font-bold grid place-items-center">
                    {unreadCount}
                  </span>
                )}
              </Link>

              {/* Admin badge */}
              {user.role === "admin" && (
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1 rounded-full bg-amber-500/10 text-amber-600 border border-amber-500/30 px-2.5 py-1 text-xs font-semibold"
                >
                  <Shield size={11} /> Admin
                </Link>
              )}

              {/* Avatar + name */}
              <div className="flex items-center gap-2 pl-1 border-l border-border ml-1">
                <div className="h-8 w-8 rounded-full bg-gradient-primary grid place-items-center text-primary-foreground font-bold text-xs shadow-soft">
                  {initials || "U"}
                </div>
                <span className="text-sm font-medium text-foreground hidden xl:block">
                  {user.firstName}
                </span>
              </div>

              {/* Logout */}
              <button
                onClick={handleLogout}
                className="inline-flex items-center justify-center h-9 w-9 rounded-full border border-border bg-background/60 text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                title={lang === "fr" ? "Se déconnecter" : "Log out"}
              >
                <LogOut size={15} />
              </button>
            </div>
          ) : (
            /* Guest state */
            <>
              <Link
                to="/login"
                className="inline-flex items-center justify-center h-10 px-5 rounded-full border border-border text-sm font-medium text-foreground hover:bg-accent transition-colors ml-1"
              >
                {lang === "fr" ? "Connexion" : "Log in"}
              </Link>
              <Link
                to="/signup"
                className="inline-flex items-center justify-center h-10 px-5 rounded-full bg-gradient-primary text-primary-foreground text-sm font-semibold shadow-soft hover:opacity-90 transition-opacity"
              >
                {lang === "fr" ? "S'inscrire" : "Sign up"}
              </Link>
            </>
          )}
        </div>

        <button
          className="lg:hidden p-2 text-foreground"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* ── Mobile menu ── */}
      {open && (
        <div className="lg:hidden border-t border-border bg-background/95 backdrop-blur-md animate-fade-in">
          <div className="px-6 py-5 flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-base font-medium text-foreground/90"
              >
                {l.label}
              </a>
            ))}

            <div className="flex items-center gap-3 pt-2 border-t border-border">
              <button
                onClick={toggleLang}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted px-3 py-1.5 text-xs font-semibold text-foreground"
              >
                <Languages size={13} />
                {lang === "fr" ? "English" : "Français"}
              </button>
              <button
                onClick={toggleTheme}
                className="inline-flex items-center justify-center h-9 w-9 rounded-full border border-border bg-muted text-foreground"
              >
                {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
              </button>
            </div>

            {user ? (
              <div className="flex flex-col gap-3 pt-1">
                <div className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-gradient-primary grid place-items-center text-primary-foreground font-bold text-sm shadow-soft">
                    {initials || "U"}
                  </div>
                  <div>
                    <div className="font-medium text-foreground text-sm">{user.firstName} {user.lastName}</div>
                    <div className="text-xs text-muted-foreground">{user.email}</div>
                  </div>
                </div>
                <Link
                  to={messagesPath}
                  onClick={() => setOpen(false)}
                  className="relative inline-flex items-center justify-center gap-2 h-11 rounded-xl border border-border text-sm font-medium text-foreground hover:bg-accent transition-colors"
                >
                  <MessageSquare size={16} />
                  {lang === "fr" ? "Messagerie" : "Messages"}
                  {unreadCount > 0 && (
                    <span className="absolute right-4 h-5 w-5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold grid place-items-center">
                      {unreadCount}
                    </span>
                  )}
                </Link>
                <button
                  onClick={handleLogout}
                  className="inline-flex items-center justify-center gap-2 h-11 rounded-xl border border-border text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  <LogOut size={15} />
                  {lang === "fr" ? "Se déconnecter" : "Log out"}
                </button>
              </div>
            ) : (
              <div className="flex gap-3 mt-1">
                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="flex-1 inline-flex items-center justify-center h-11 rounded-xl border border-border text-sm font-medium text-foreground hover:bg-accent transition-colors"
                >
                  {lang === "fr" ? "Connexion" : "Log in"}
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setOpen(false)}
                  className="flex-1 inline-flex items-center justify-center h-11 rounded-xl bg-gradient-primary text-primary-foreground text-sm font-semibold shadow-soft hover:opacity-90 transition-opacity"
                >
                  {lang === "fr" ? "S'inscrire" : "Sign up"}
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
