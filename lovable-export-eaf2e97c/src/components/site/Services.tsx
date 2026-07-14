import { useState } from "react";
import { GraduationCap, CalendarCheck, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ServiceFormDialog } from "./ServiceFormDialog";

export type Service = {
  id: string;
  title: string;
  price: string;
  description: string;
  features: string[];
  icon: typeof GraduationCap;
  featured?: boolean;
};

const services: Service[] = [
  {
    id: "campus-france",
    title: "Accompagnement Campus France",
    price: "16 000 DA",
    description:
      "Prise en charge complète de votre procédure Campus France, de A à Z.",
    features: [
      "Constitution du dossier Campus France",
      "Conseil pour le choix des formations",
      "Préparation à l'entretien Campus France",
      "Suivi complet jusqu'à la réponse finale",
    ],
    icon: GraduationCap,
    featured: true,
  },
  {
    id: "rdv-tcf",
    title: "Rendez-vous TCF",
    price: "2 000 DA",
    description:
      "Nous nous occupons de réserver votre place TCF rapidement.",
    features: [
      "Assistance à la prise de rendez-vous",
      "Planification de la session TCF",
      "Confirmation et rappel du RDV",
    ],
    icon: CalendarCheck,
  },
];

export function Services() {
  const [selected, setSelected] = useState<Service | null>(null);

  return (
    <section id="services" className="py-24 md:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <div className="text-xs uppercase tracking-[0.22em] text-primary font-semibold">
            Nos services
          </div>
          <h2 className="mt-3 text-3xl md:text-5xl font-display font-semibold text-foreground leading-tight">
            Des offres claires, sans surprise
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Cliquez sur un service pour demander votre prise en charge. Notre équipe vous
            recontacte sous 24h.
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <button
                key={s.id}
                onClick={() => setSelected(s)}
                className={`group text-left relative overflow-hidden rounded-2xl border p-8 md:p-10 hover-lift bg-card animate-fade-up ${
                  s.featured
                    ? "border-primary/30 shadow-card"
                    : "border-border shadow-soft"
                }`}
                style={{ animationDelay: `${i * 100}ms` }}
              >
                {s.featured && (
                  <span className="absolute top-5 right-5 inline-flex items-center rounded-full bg-gradient-primary text-primary-foreground px-3 py-1 text-[11px] font-semibold tracking-wide">
                    POPULAIRE
                  </span>
                )}

                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-xl bg-gradient-primary text-primary-foreground grid place-items-center shadow-soft">
                    <Icon size={26} />
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-display font-semibold text-foreground">
                      {s.title}
                    </h3>
                    <div className="mt-1 text-primary font-semibold text-lg">{s.price}</div>
                  </div>
                </div>

                <p className="mt-5 text-muted-foreground">{s.description}</p>

                <ul className="mt-6 space-y-2.5">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-foreground/85">
                      <Check size={16} className="text-primary mt-0.5 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-6 border-t border-border flex items-center justify-between">
                  <span className="text-sm font-medium text-foreground">
                    Demander ce service
                  </span>
                  <span className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-primary text-primary-foreground transition-transform group-hover:translate-x-1">
                    <ArrowRight size={18} />
                  </span>
                </div>

                <div className="pointer-events-none absolute -bottom-20 -right-20 h-48 w-48 rounded-full bg-primary/8 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            );
          })}
        </div>

        <div className="mt-10 text-center text-sm text-muted-foreground">
          Besoin d'un accompagnement sur mesure ?{" "}
          <a href="#contact" className="text-primary font-medium hover:underline">
            Contactez-nous
          </a>
        </div>
      </div>

      <ServiceFormDialog
        service={selected}
        open={!!selected}
        onOpenChange={(o) => !o && setSelected(null)}
      />
    </section>
  );
}
