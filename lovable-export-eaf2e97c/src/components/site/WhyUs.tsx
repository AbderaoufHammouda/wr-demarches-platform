import { Users, Zap, Trophy, HeartHandshake, FileCheck2, Globe2 } from "lucide-react";
import visaImg from "@/assets/visa-docs.jpg";

const items = [
  { icon: Users, title: "100% Algérie", desc: "Spécialisés exclusivement pour les étudiants algériens." },
  { icon: Zap, title: "Réponse rapide", desc: "Nous vous recontactons sous 24h ouvrées." },
  { icon: Trophy, title: "Haut taux de réussite", desc: "Méthodologie éprouvée sur des centaines de dossiers." },
  { icon: HeartHandshake, title: "Suivi personnalisé", desc: "Un référent dédié du début jusqu'à votre départ." },
  { icon: FileCheck2, title: "Expertise Campus France", desc: "Maîtrise complète de la procédure et des délais." },
  { icon: Globe2, title: "Réseau en France", desc: "Conseils pratiques pour votre installation sur place." },
];

export function WhyUs() {
  return (
    <section id="why" className="py-24 md:py-32 bg-gradient-subtle">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="text-xs uppercase tracking-[0.22em] text-primary font-semibold">
              Pourquoi nous choisir
            </div>
            <h2 className="mt-3 text-3xl md:text-5xl font-display font-semibold text-foreground leading-tight">
              L'expertise qui fait la différence
            </h2>
            <p className="mt-5 text-muted-foreground text-lg">
              Nous combinons connaissance fine de la procédure Campus France et écoute des
              étudiants algériens pour maximiser vos chances d'admission.
            </p>
            <div className="mt-8 relative rounded-2xl overflow-hidden shadow-card hidden lg:block">
              <img
                src={visaImg}
                alt="Documents et passeport pour la procédure visa"
                className="w-full aspect-[4/3] object-cover"
                loading="lazy"
                width={1200}
                height={900}
              />
            </div>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {items.map((it, i) => {
              const Icon = it.icon;
              return (
                <div
                  key={it.title}
                  className="group rounded-2xl border border-border bg-card p-6 hover-lift animate-fade-up"
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <div className="h-11 w-11 rounded-xl bg-primary/10 text-primary grid place-items-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-5 font-display font-semibold text-foreground text-lg">
                    {it.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {it.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
