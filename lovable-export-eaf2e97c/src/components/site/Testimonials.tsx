import { Star, Quote } from "lucide-react";
import s1 from "@/assets/student-1.jpg";
import s2 from "@/assets/student-2.jpg";
import s3 from "@/assets/student-3.jpg";

const items = [
  {
    name: "Yasmine B.",
    role: "Master Marketing · Sorbonne",
    city: "Alger",
    img: s1,
    quote:
      "Grâce à WR DEMARCHE, mon dossier Campus France a été accepté du premier coup. Un accompagnement rassurant à chaque étape.",
  },
  {
    name: "Karim L.",
    role: "Licence Informatique · Lyon 1",
    city: "Oran",
    img: s2,
    quote:
      "L'équipe a préparé mon entretien Campus France comme un vrai pro. Visa obtenu sans aucun stress.",
  },
  {
    name: "Amira K.",
    role: "Master Droit · Aix-Marseille",
    city: "Constantine",
    img: s3,
    quote:
      "Rapides, sérieux et très à l'écoute. Je recommande à toute étudiante algérienne qui veut étudier en France.",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-xs uppercase tracking-[0.22em] text-primary font-semibold">
            Témoignages
          </div>
          <h2 className="mt-3 text-3xl md:text-5xl font-display font-semibold text-foreground leading-tight">
            Ils ont réussi leur projet d'études
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Des centaines d'étudiants algériens nous ont fait confiance.
          </p>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {items.map((t, i) => (
            <article
              key={t.name}
              className="relative rounded-2xl border border-border bg-card p-7 shadow-soft hover-lift animate-fade-up"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <Quote className="absolute top-6 right-6 text-primary/15" size={48} />
              <div className="flex items-center gap-1 text-france-red">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="mt-5 text-foreground/90 leading-relaxed">"{t.quote}"</p>
              <div className="mt-6 pt-6 border-t border-border flex items-center gap-3">
                <img
                  src={t.img}
                  alt={t.name}
                  className="h-12 w-12 rounded-full object-cover"
                  loading="lazy"
                  width={48}
                  height={48}
                />
                <div>
                  <div className="font-semibold text-foreground text-sm">{t.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {t.role} · {t.city}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
