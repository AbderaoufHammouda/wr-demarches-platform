import { MessageCircle, Mail, Instagram, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-gradient-subtle">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-primary text-primary-foreground shadow-elegant">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, white 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
          <div className="relative grid lg:grid-cols-2 gap-10 p-10 md:p-16">
            <div>
              <div className="text-xs uppercase tracking-[0.22em] text-primary-foreground/80 font-semibold">
                Contactez-nous
              </div>
              <h2 className="mt-3 text-3xl md:text-5xl font-display font-semibold leading-tight">
                Prêt à lancer votre projet d'études en France ?
              </h2>
              <p className="mt-5 text-primary-foreground/85 text-lg max-w-lg">
                Écrivez-nous sur WhatsApp ou par email — un conseiller vous répond sous 24h.
              </p>

              <div className="mt-8 space-y-4">
                <a
                  href="https://wa.me/213000000000"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-primary-foreground/90 hover:text-white transition-colors"
                >
                  <Phone size={18} /> +213 00 000 000
                </a>
                <a
                  href="mailto:contact@wrdemarche.com"
                  className="flex items-center gap-3 text-primary-foreground/90 hover:text-white transition-colors"
                >
                  <Mail size={18} /> contact@wrdemarche.com
                </a>
                <a
                  href="https://instagram.com/wrdemarche"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-primary-foreground/90 hover:text-white transition-colors"
                >
                  <Instagram size={18} /> @wrdemarche
                </a>
                <div className="flex items-center gap-3 text-primary-foreground/90">
                  <MapPin size={18} /> Algérie
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4 lg:items-end lg:justify-center">
              <Button
                asChild
                size="lg"
                className="h-14 px-7 bg-white text-primary hover:bg-white/90 shadow-elegant text-base"
              >
                <a
                  href="https://wa.me/213000000000"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2"
                >
                  <MessageCircle size={20} /> Contacter sur WhatsApp
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-14 px-7 border-white/40 bg-white/5 text-white hover:bg-white/15 hover:text-white text-base"
              >
                <a href="mailto:contact@wrdemarche.com">Envoyer un email</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-10">
      <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2.5">
          <div className="h-7 w-7 rounded-md bg-gradient-primary grid place-items-center text-primary-foreground font-bold text-[11px]">
            WR
          </div>
          <span className="font-medium text-foreground">WR DEMARCHE</span>
          <span>· Campus France Algérie</span>
        </div>
        <div>© {new Date().getFullYear()} WR DEMARCHE. Tous droits réservés.</div>
      </div>
    </footer>
  );
}
