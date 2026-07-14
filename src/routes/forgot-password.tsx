import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Loader2, Mail, CheckCircle2 } from "lucide-react";
import { AuthLayout, AuthInput } from "@/components/auth/AuthLayout";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({
    meta: [
      { title: "Mot de passe oublié — WR DEMARCHE" },
      { name: "description", content: "Réinitialisez votre mot de passe WR DEMARCHE" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@500;600;700;800&display=swap",
      },
    ],
  }),
  component: ForgotPasswordPage,
});

function ForgotPasswordPage() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [email, setEmail] = useState("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setEmail(String(formData.get("email") || ""));
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSent(true);
    toast.success("Email envoyé !");
  };

  return (
    <AuthLayout
      testimonial={{
        quote:
          "Rapides, sérieux et très à l'écoute. Je recommande à toute étudiante algérienne qui veut étudier en France.",
        name: "Amira K.",
        role: "Master Droit · Aix-Marseille",
      }}
    >
      <div className="animate-fade-up">
        {!sent ? (
          <>
            {/* Back link */}
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <ArrowLeft size={15} />
              Retour à la connexion
            </Link>

            <div className="h-14 w-14 rounded-2xl bg-primary/10 grid place-items-center mb-6">
              <Mail className="text-primary" size={26} />
            </div>

            <h1 className="font-display text-3xl font-semibold text-foreground tracking-tight">
              Mot de passe oublié ?
            </h1>
            <p className="mt-2 text-muted-foreground">
              Entrez votre email et nous vous enverrons un lien pour réinitialiser votre mot de
              passe.
            </p>

            <form onSubmit={onSubmit} className="mt-8 space-y-5">
              <AuthInput
                id="email"
                name="email"
                type="email"
                label="Email"
                placeholder="vous@exemple.com"
                autoComplete="email"
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full h-12 rounded-xl bg-gradient-primary text-primary-foreground font-semibold text-sm shadow-elegant hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {loading ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  <>
                    Envoyer le lien <ArrowRight size={16} />
                  </>
                )}
              </button>
            </form>
          </>
        ) : (
          /* ── Success state ─────────────────── */
          <div className="text-center animate-scale-in">
            <div className="mx-auto h-16 w-16 rounded-full bg-emerald-500/10 grid place-items-center mb-6">
              <CheckCircle2 className="text-emerald-500" size={32} />
            </div>

            <h1 className="font-display text-3xl font-semibold text-foreground tracking-tight">
              Email envoyé !
            </h1>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              Nous avons envoyé un lien de réinitialisation à{" "}
              <span className="font-medium text-foreground">{email}</span>. Vérifiez votre
              boîte de réception.
            </p>

            <div className="mt-8 p-4 rounded-xl bg-muted/50 border border-border">
              <p className="text-xs text-muted-foreground">
                Vous n'avez pas reçu l'email ? Vérifiez votre dossier spam ou{" "}
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    toast.info("Vous pouvez réessayer.");
                  }}
                  className="text-primary font-medium hover:underline"
                >
                  réessayez
                </button>
                .
              </p>
            </div>

            <Link
              to="/login"
              className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              <ArrowLeft size={15} />
              Retour à la connexion
            </Link>
          </div>
        )}
      </div>
      <Toaster richColors position="top-center" />
    </AuthLayout>
  );
}
