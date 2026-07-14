import { Users, Zap, Trophy, HeartHandshake, FileCheck2, Globe2 } from "lucide-react";
import visaImg from "@/assets/visa-docs.jpg";
import { useLang } from "@/lib/i18n";

const icons = [Users, Zap, Trophy, HeartHandshake, FileCheck2, Globe2];

export function WhyUs() {
  const { t } = useLang();
  const w = t.why;

  return (
    <section id="why" className="py-24 md:py-32 bg-gradient-subtle">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="text-xs uppercase tracking-[0.22em] text-primary font-semibold">
              {w.label}
            </div>
            <h2 className="mt-3 text-3xl md:text-5xl font-display font-semibold text-foreground leading-tight">
              {w.h2}
            </h2>
            <p className="mt-5 text-muted-foreground text-lg">{w.p}</p>
            <div className="mt-8 relative rounded-2xl overflow-hidden shadow-card hidden lg:block">
              <img
                src={visaImg}
                alt={w.imgAlt}
                className="w-full aspect-[4/3] object-cover"
                loading="lazy"
                width={1200}
                height={900}
              />
            </div>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-5">
            {w.items.map((it, i) => {
              const Icon = icons[i];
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
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{it.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
