import { CheckCircle2 } from "lucide-react";
import aboutImg from "@/assets/about-students.jpg";

const points = [
  "Étude personnalisée de votre dossier Campus France",
  "Préparation TCF & prise de rendez-vous",
  "Coaching pour l'entretien Campus France",
  "Suivi jusqu'à l'obtention du visa étudiant",
];

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-gradient-subtle">
      <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-primary opacity-10 rounded-3xl blur-2xl" />
          <img
            src={aboutImg}
            alt="Étudiants en cours dans une université française"
            className="relative rounded-2xl shadow-elegant w-full object-cover aspect-[4/3]"
            loading="lazy"
            width={1200}
            height={900}
          />
          <div className="absolute -bottom-6 -right-6 bg-card border border-border rounded-2xl shadow-card p-5 hidden md:block">
            <div className="text-3xl font-display font-bold text-primary">98%</div>
            <div className="text-xs text-muted-foreground mt-1 max-w-[140px]">
              Taux de satisfaction de nos étudiants
            </div>
          </div>
        </div>

        <div>
          <div className="text-xs uppercase tracking-[0.22em] text-primary font-semibold">
            À propos de WR DEMARCHE
          </div>
          <h2 className="mt-3 text-3xl md:text-5xl font-display font-semibold text-foreground leading-tight">
            Votre partenaire de confiance pour étudier en France
          </h2>
          <p className="mt-5 text-muted-foreground text-lg leading-relaxed">
            WR DEMARCHE accompagne les étudiants algériens à chaque étape de la procédure
            Campus France. De la constitution du dossier jusqu'à l'obtention du visa étudiant,
            nous assurons un suivi professionnel, rapide et fiable.
          </p>

          <ul className="mt-8 space-y-3.5">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3">
                <CheckCircle2 className="text-primary mt-0.5 shrink-0" size={20} />
                <span className="text-foreground/90">{p}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <span className="inline-flex items-center rounded-full bg-primary/8 text-primary px-4 py-1.5 text-sm font-medium">
              Accompagnement personnalisé
            </span>
            <span className="inline-flex items-center rounded-full bg-france-red/10 text-france-red px-4 py-1.5 text-sm font-medium">
              Suivi jusqu'au visa
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
