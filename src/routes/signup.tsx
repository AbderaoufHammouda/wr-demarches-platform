import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Eye, EyeOff, ArrowRight, Loader2, Check } from "lucide-react";
import {
  AuthLayout,
  AuthDivider,
  GoogleButton,
  AuthInput,
} from "@/components/auth/AuthLayout";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Inscription — WR DEMARCHE" },
      { name: "description", content: "Créez votre compte WR DEMARCHE" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@500;600;700;800&display=swap",
      },
    ],
  }),
  component: SignupPage,
});

const strengthChecks = [
  { label: "8 caractères minimum", test: (p: string) => p.length >= 8 },
  { label: "Une majuscule", test: (p: string) => /[A-Z]/.test(p) },
  { label: "Un chiffre", test: (p: string) => /\d/.test(p) },
];

function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [password, setPassword] = useState("");

  const strength = strengthChecks.filter((c) => c.test(password)).length;
  const strengthColor =
    strength === 0
      ? "bg-border"
      : strength === 1
        ? "bg-red-400"
        : strength === 2
          ? "bg-amber-400"
          : "bg-emerald-400";

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (strength < 3) {
      toast.error("Le mot de passe ne remplit pas tous les critères.");
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    toast.success("Compte créé ! Vérifiez votre email.");
  };

  const onGoogle = () => {
    toast.info("Redirection vers Google...");
  };

  return (
    <AuthLayout
      testimonial={{
        quote:
          "L'équipe a préparé mon entretien Campus France comme un vrai pro. Visa obtenu sans aucun stress.",
        name: "Karim L.",
        role: "Licence Informatique · Lyon 1",
      }}
    >
      <div className="animate-fade-up">
        <h1 className="font-display text-3xl font-semibold text-foreground tracking-tight">
          Créer votre compte
        </h1>
        <p className="mt-2 text-muted-foreground">
          Rejoignez +500 étudiants algériens accompagnés.
        </p>

        <div className="mt-8">
          <GoogleButton onClick={onGoogle} label="S'inscrire avec Google" />
        </div>

        <AuthDivider text="ou par email" />

        <form onSubmit={onSubmit} className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <AuthInput
              id="firstName"
              name="firstName"
              label="Prénom"
              placeholder="Yasmine"
              autoComplete="given-name"
            />
            <AuthInput
              id="lastName"
              name="lastName"
              label="Nom"
              placeholder="Benali"
              autoComplete="family-name"
            />
          </div>

          <AuthInput
            id="email"
            name="email"
            type="email"
            label="Email"
            placeholder="vous@exemple.com"
            autoComplete="email"
          />

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label htmlFor="password" className="text-sm font-medium text-foreground">
                Mot de passe
              </label>
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
              >
                {showPassword ? <EyeOff size={13} /> : <Eye size={13} />}
                {showPassword ? "Masquer" : "Afficher"}
              </button>
            </div>
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              required
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="flex h-12 w-full rounded-xl border border-input bg-card px-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1 focus:ring-offset-background transition-shadow"
            />

            {/* Password strength bar */}
            {password.length > 0 && (
              <div className="space-y-2.5 pt-1 animate-fade-in">
                <div className="flex gap-1.5">
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                        i < strength ? strengthColor : "bg-border"
                      }`}
                    />
                  ))}
                </div>
                <div className="space-y-1">
                  {strengthChecks.map((c) => {
                    const pass = c.test(password);
                    return (
                      <div
                        key={c.label}
                        className={`flex items-center gap-2 text-xs transition-colors ${
                          pass ? "text-emerald-500" : "text-muted-foreground"
                        }`}
                      >
                        <Check
                          size={12}
                          className={pass ? "opacity-100" : "opacity-30"}
                        />
                        {c.label}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="flex items-start gap-2.5 pt-1">
            <input
              id="terms"
              type="checkbox"
              required
              className="mt-0.5 h-4 w-4 rounded border-border text-primary focus:ring-ring"
            />
            <label htmlFor="terms" className="text-xs text-muted-foreground leading-relaxed">
              J'accepte les{" "}
              <a href="#" className="text-primary hover:underline">
                conditions d'utilisation
              </a>{" "}
              et la{" "}
              <a href="#" className="text-primary hover:underline">
                politique de confidentialité
              </a>
            </label>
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
                Créer mon compte <ArrowRight size={16} />
              </>
            )}
          </button>
        </form>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Déjà un compte ?{" "}
          <Link to="/login" className="text-primary font-semibold hover:underline">
            Se connecter
          </Link>
        </p>
      </div>
      <Toaster richColors position="top-center" />
    </AuthLayout>
  );
}
