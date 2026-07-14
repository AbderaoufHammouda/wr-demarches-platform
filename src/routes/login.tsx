import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Eye, EyeOff, ArrowRight, Loader2 } from "lucide-react";
import {
  AuthLayout,
  AuthDivider,
  GoogleButton,
  AuthInput,
} from "@/components/auth/AuthLayout";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Connexion — WR DEMARCHE" },
      { name: "description", content: "Connectez-vous à votre espace WR DEMARCHE" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@500;600;700;800&display=swap",
      },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    toast.success("Connexion réussie ! Bienvenue.");
  };

  const onGoogle = () => {
    toast.info("Redirection vers Google...");
  };

  return (
    <AuthLayout
      testimonial={{
        quote:
          "Grâce à WR DEMARCHE, mon dossier Campus France a été accepté du premier coup. Un accompagnement rassurant.",
        name: "Yasmine B.",
        role: "Master Marketing · Sorbonne",
      }}
    >
      <div className="animate-fade-up">
        <h1 className="font-display text-3xl font-semibold text-foreground tracking-tight">
          Bon retour parmi nous
        </h1>
        <p className="mt-2 text-muted-foreground">
          Connectez-vous pour accéder à votre espace.
        </p>

        <div className="mt-8">
          <GoogleButton onClick={onGoogle} label="Continuer avec Google" />
        </div>

        <AuthDivider text="ou par email" />

        <form onSubmit={onSubmit} className="space-y-5">
          <AuthInput
            id="email"
            name="email"
            type="email"
            label="Email"
            placeholder="vous@exemple.com"
            autoComplete="email"
          />

          <AuthInput
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            label="Mot de passe"
            placeholder="••••••••"
            autoComplete="current-password"
          >
            <Link
              to="/forgot-password"
              className="text-xs text-primary hover:underline font-medium"
            >
              Mot de passe oublié ?
            </Link>
          </AuthInput>

          {/* Show/hide password toggle */}
          <div className="-mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
              {showPassword ? "Masquer" : "Afficher"}
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-12 rounded-xl bg-gradient-primary text-primary-foreground font-semibold text-sm shadow-elegant hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {loading ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              <>
                Se connecter <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Pas encore de compte ?{" "}
          <Link to="/signup" className="text-primary font-semibold hover:underline">
            Créer un compte
          </Link>
        </p>
      </div>
      <Toaster richColors position="top-center" />
    </AuthLayout>
  );
}
