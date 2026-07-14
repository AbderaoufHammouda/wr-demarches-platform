import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { About } from "@/components/site/About";
import { Services } from "@/components/site/Services";
import { WhyUs } from "@/components/site/WhyUs";
import { Testimonials } from "@/components/site/Testimonials";
import { Contact, Footer } from "@/components/site/Contact";
import { WhatsAppFab } from "@/components/site/WhatsAppFab";
import { Toaster } from "@/components/ui/sonner";
import { LangProvider } from "@/lib/i18n";
import { ThemeProvider } from "@/lib/theme";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "WR DEMARCHE — Accompagnement Campus France pour étudiants algériens" },
      {
        name: "description",
        content:
          "Accompagnement complet Campus France pour étudiants algériens : dossier, TCF, entretien et visa. Réussissez votre projet d'études en France avec WR DEMARCHE.",
      },
      { property: "og:title", content: "WR DEMARCHE — Campus France Algérie" },
      {
        property: "og:description",
        content:
          "Spécialistes de l'accompagnement Campus France pour étudiants algériens. Dossier, TCF, entretien et visa.",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@500;600;700;800&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <ThemeProvider>
      <LangProvider>
        <div className="min-h-screen bg-background">
          <Navbar />
          <main>
            <Hero />
            <About />
            <Services />
            <WhyUs />
            <Testimonials />
            <Contact />
          </main>
          <Footer />
          <WhatsAppFab />
          <Toaster richColors position="top-center" />
        </div>
      </LangProvider>
    </ThemeProvider>
  );
}
