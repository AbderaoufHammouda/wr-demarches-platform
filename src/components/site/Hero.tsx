import { ArrowRight, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/hero-paris.jpg";
import { useLang } from "@/lib/i18n";

export function Hero() {
  const { t } = useLang();
  const h = t.hero;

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
            {h.badge}
          </div>

          <h1 className="mt-6 font-display text-4xl md:text-6xl lg:text-7xl font-semibold leading-[1.05] text-balance animate-fade-up">
            {h.h1a}{" "}
            <span className="relative whitespace-nowrap">
              {h.h1b}
              <span className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-accent-line rounded-full" />
            </span>
          </h1>

          <p
            className="mt-6 text-lg md:text-xl text-white/85 max-w-2xl animate-fade-up"
            style={{ animationDelay: "120ms" }}
          >
            {h.sub}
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
                {h.cta1} <ArrowRight size={18} />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 px-6 border-white/40 bg-white/5 text-white hover:bg-white/15 hover:text-white"
            >
              <a href="#services">{h.cta2}</a>
            </Button>
          </div>

          <div
            className="mt-10 flex flex-wrap items-center gap-6 text-sm text-white/80 animate-fade-up"
            style={{ animationDelay: "360ms" }}
          >
            <div className="inline-flex items-center gap-2">
              <ShieldCheck size={18} className="text-white" />
              {h.badge1}
            </div>
            <div className="h-4 w-px bg-white/30" />
            <div>{h.badge2}</div>
            <div className="h-4 w-px bg-white/30 hidden md:block" />
            <div className="hidden md:block">{h.badge3}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
