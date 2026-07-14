import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-paris.jpg";

export function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] flex items-center overflow-hidden pt-16">
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Campus universitaire à Paris au coucher du soleil"
          className="h-full w-full object-cover"
          width={1920}
          height={1280}
        />
        <div className="absolute inset-0 bg-gradient-hero" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-24 md:py-32 w-full">
        <div className="max-w-3xl text-primary-foreground">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 backdrop-blur-md px-4 py-1.5 text-xs font-medium tracking-wide animate-fade-in">
            <Sparkles size={14} />
            Accompagnement Campus France · Algérie → France
          </div>

          <h1 className="mt-6 font-display text-4xl md:text-6xl lg:text-7xl font-semibold leading-[1.05] text-balance animate-fade-up">
            Réussissez votre projet d'études en{" "}
            <span className="relative whitespace-nowrap">
              France
              <span className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-accent-line rounded-full" />
            </span>{" "}
            avec WR DEMARCHE
          </h1>

          <p
            className="mt-6 text-lg md:text-xl text-white/85 max-w-2xl animate-fade-up"
            style={{ animationDelay: "120ms" }}
          >
            Accompagnement complet Campus France pour étudiants algériens — dossier, TCF,
            entretien et visa, du début jusqu'à votre arrivée en France.
          </p>

          <div
            className="mt-8 flex flex-wrap gap-3 animate-fade-up"
            style={{ animationDelay: "240ms" }}
          >
            <Button
              asChild
              size="lg"
              className="h-12 px-6 bg-white text-primary hover:bg-white/90 shadow-elegant"
            >
              <a href="#contact" className="inline-flex items-center gap-2">
                Prendre un rendez-vous <ArrowRight size={18} />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 px-6 border-white/40 bg-white/5 text-white hover:bg-white/15 hover:text-white"
            >
              <a href="#services">Voir nos services</a>
            </Button>
          </div>

          <div
            className="mt-10 flex flex-wrap items-center gap-6 text-sm text-white/80 animate-fade-up"
            style={{ animationDelay: "360ms" }}
          >
            <div className="inline-flex items-center gap-2">
              <ShieldCheck size={18} className="text-white" />
              Suivi jusqu'à obtention du visa
            </div>
            <div className="h-4 w-px bg-white/30" />
            <div>+500 étudiants accompagnés</div>
            <div className="h-4 w-px bg-white/30 hidden md:block" />
            <div className="hidden md:block">Réponse sous 24h</div>
          </div>
        </div>
      </div>
    </section>
  );
}
