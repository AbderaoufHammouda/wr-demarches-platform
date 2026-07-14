import { type ReactNode } from "react";
import authBg from "@/assets/auth-bg.jpg";

export function AuthLayout({
  children,
  testimonial,
}: {
  children: ReactNode;
  testimonial?: { quote: string; name: string; role: string };
}) {
  return (
    <div className="min-h-screen flex">
      {/* Left — Image panel */}
      <div className="hidden lg:flex lg:w-[55%] relative overflow-hidden">
        <img
          src={authBg}
          alt="Paris at twilight"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />

        {/* Floating brand */}
        <div className="relative z-10 flex flex-col justify-between p-10 w-full">
          <a href="/" className="flex items-center gap-3 group">
            <div className="h-11 w-11 rounded-xl bg-white/15 backdrop-blur-md border border-white/20 grid place-items-center text-white font-display font-bold text-sm transition-all group-hover:bg-white/25">
              WR
            </div>
            <div className="leading-tight">
              <div className="font-display font-semibold text-white text-lg tracking-tight">
                WR DEMARCHE
              </div>
              <div className="text-[10px] uppercase tracking-[0.2em] text-white/60">
                Campus France
              </div>
            </div>
          </a>

          {testimonial && (
            <div className="max-w-md">
              <div className="backdrop-blur-xl bg-white/8 border border-white/15 rounded-2xl p-8">
                <svg
                  className="text-white/30 mb-4"
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M11.3 3.3C7.4 5.2 5.5 8.5 5.5 13H9c.6 0 1 .4 1 1v7c0 .6-.4 1-1 1H2c-.6 0-1-.4-1-1v-7c0-5 2.5-9.3 6.5-11.7l1.4 1zm11 0C18.4 5.2 16.5 8.5 16.5 13H20c.6 0 1 .4 1 1v7c0 .6-.4 1-1 1h-7c-.6 0-1-.4-1-1v-7c0-5 2.5-9.3 6.5-11.7l1.4 1z" />
                </svg>
                <p className="text-white/90 text-base leading-relaxed italic">
                  "{testimonial.quote}"
                </p>
                <div className="mt-5 flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full bg-gradient-to-br from-white/30 to-white/10 grid place-items-center text-white font-bold text-xs">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-white font-medium text-sm">{testimonial.name}</div>
                    <div className="text-white/50 text-xs">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right — Form panel */}
      <div className="flex-1 flex items-center justify-center bg-background px-6 py-10 lg:px-16">
        <div className="w-full max-w-[420px]">
          {/* Mobile brand */}
          <div className="lg:hidden flex items-center gap-2.5 mb-10">
            <div className="h-9 w-9 rounded-lg bg-gradient-primary grid place-items-center text-primary-foreground font-display font-bold text-sm shadow-soft">
              WR
            </div>
            <div className="font-display font-semibold text-foreground tracking-tight">
              WR DEMARCHE
            </div>
          </div>

          {children}
        </div>
      </div>
    </div>
  );
}

/* ── Shared UI pieces ─────────────────────────────────────────────── */

export function AuthDivider({ text }: { text: string }) {
  return (
    <div className="relative my-7">
      <div className="absolute inset-0 flex items-center">
        <div className="w-full border-t border-border" />
      </div>
      <div className="relative flex justify-center text-xs uppercase">
        <span className="bg-background px-3 text-muted-foreground tracking-wider">{text}</span>
      </div>
    </div>
  );
}

export function GoogleButton({ onClick, label }: { onClick?: () => void; label: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full inline-flex items-center justify-center gap-3 rounded-xl border border-border bg-card h-12 px-4 text-sm font-medium text-foreground hover:bg-accent transition-colors shadow-soft"
    >
      <svg viewBox="0 0 24 24" width="20" height="20">
        <path
          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
          fill="#4285F4"
        />
        <path
          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          fill="#34A853"
        />
        <path
          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
          fill="#FBBC05"
        />
        <path
          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
          fill="#EA4335"
        />
      </svg>
      {label}
    </button>
  );
}

export function AuthInput({
  id,
  name,
  type = "text",
  label,
  placeholder,
  required = true,
  autoComplete,
  children,
}: {
  id: string;
  name: string;
  type?: string;
  label: string;
  placeholder: string;
  required?: boolean;
  autoComplete?: string;
  children?: ReactNode;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="text-sm font-medium text-foreground">
          {label}
        </label>
        {children}
      </div>
      <input
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        autoComplete={autoComplete}
        className="flex h-12 w-full rounded-xl border border-input bg-card px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1 focus:ring-offset-background transition-shadow"
      />
    </div>
  );
}
