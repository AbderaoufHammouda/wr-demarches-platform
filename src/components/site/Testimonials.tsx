import { Star, Quote } from "lucide-react";
import s1 from "@/assets/student-1.jpg";
import s2 from "@/assets/student-2.jpg";
import s3 from "@/assets/student-3.jpg";
import { useLang } from "@/lib/i18n";

const avatars = [s1, s2, s3];

export function Testimonials() {
  const { t } = useLang();
  const tm = t.testimonials;

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-background">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-xs uppercase tracking-[0.22em] text-primary font-semibold">
            {tm.label}
          </div>
          <h2 className="mt-3 text-3xl md:text-5xl font-display font-semibold text-foreground leading-tight">
            {tm.h2}
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">{tm.p}</p>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {tm.items.map((item, i) => (
            <article
              key={item.name}
              className="relative rounded-2xl border border-border bg-card p-7 shadow-soft hover-lift animate-fade-up"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <Quote className="absolute top-6 right-6 text-primary/15" size={48} />
              <div className="flex items-center gap-1 text-france-red">
                {Array.from({ length: 5 }).map((_, k) => (
                  <Star key={k} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="mt-5 text-foreground/90 leading-relaxed">"{item.quote}"</p>
              <div className="mt-6 pt-6 border-t border-border flex items-center gap-3">
                <img
                  src={avatars[i]}
                  alt={item.name}
                  className="h-12 w-12 rounded-full object-cover"
                  loading="lazy"
                  width={48}
                  height={48}
                />
                <div>
                  <div className="font-semibold text-foreground text-sm">{item.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {item.role} · {item.city}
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
