import { createContext, useContext, useState, type ReactNode } from "react";

export type Lang = "fr" | "en";

export const translations = {
  fr: {
    // Navbar
    nav: {
      about: "À propos",
      services: "Services",
      why: "Pourquoi nous",
      testimonials: "Témoignages",
      contact: "Contact",
      cta: "Prendre rendez-vous",
    },
    // Hero
    hero: {
      badge: "Accompagnement Campus France · Algérie → France",
      h1a: "Réussissez votre projet d'études en",
      h1b: "France",
      sub: "Accompagnement complet Campus France pour étudiants algériens — dossier, TCF, entretien et visa, du début jusqu'à votre arrivée en France.",
      cta1: "Prendre un rendez-vous",
      cta2: "Voir nos services",
      badge1: "Suivi jusqu'à obtention du visa",
      badge2: "+500 étudiants accompagnés",
      badge3: "Réponse sous 24h",
    },
    // About
    about: {
      label: "À propos de WR DEMARCHE",
      h2: "Votre partenaire de confiance pour étudier en France",
      p: "WR DEMARCHE accompagne les étudiants algériens à chaque étape de la procédure Campus France. De la constitution du dossier jusqu'à l'obtention du visa étudiant, nous assurons un suivi professionnel, rapide et fiable.",
      points: [
        "Étude personnalisée de votre dossier Campus France",
        "Préparation TCF & prise de rendez-vous",
        "Coaching pour l'entretien Campus France",
        "Suivi jusqu'à l'obtention du visa étudiant",
      ],
      tag1: "Accompagnement personnalisé",
      tag2: "Suivi jusqu'au visa",
      stat: "Taux de satisfaction de nos étudiants",
      imgAlt: "Étudiants en cours dans une université française",
    },
    // Services
    services: {
      label: "Nos services",
      h2: "Des offres claires, sans surprise",
      p: "Cliquez sur un service pour demander votre prise en charge. Notre équipe vous recontacte sous 24h.",
      popular: "POPULAIRE",
      request: "Demander ce service",
      more: "Besoin d'un accompagnement sur mesure ?",
      contact: "Contactez-nous",
      items: [
        {
          id: "campus-france",
          title: "Accompagnement Campus France",
          price: "16 000 DA",
          description: "Prise en charge complète de votre procédure Campus France, de A à Z.",
          features: [
            "Constitution du dossier Campus France",
            "Conseil pour le choix des formations",
            "Préparation à l'entretien Campus France",
            "Suivi complet jusqu'à la réponse finale",
          ],
        },
        {
          id: "rdv-tcf",
          title: "Rendez-vous TCF",
          price: "2 000 DA",
          description: "Nous nous occupons de réserver votre place TCF rapidement.",
          features: [
            "Assistance à la prise de rendez-vous",
            "Planification de la session TCF",
            "Confirmation et rappel du RDV",
          ],
        },
      ],
    },
    // WhyUs
    why: {
      label: "Pourquoi nous choisir",
      h2: "L'expertise qui fait la différence",
      p: "Nous combinons connaissance fine de la procédure Campus France et écoute des étudiants algériens pour maximiser vos chances d'admission.",
      imgAlt: "Documents et passeport pour la procédure visa",
      items: [
        { title: "100% Algérie", desc: "Spécialisés exclusivement pour les étudiants algériens." },
        { title: "Réponse rapide", desc: "Nous vous recontactons sous 24h ouvrées." },
        { title: "Haut taux de réussite", desc: "Méthodologie éprouvée sur des centaines de dossiers." },
        { title: "Suivi personnalisé", desc: "Un référent dédié du début jusqu'à votre départ." },
        { title: "Expertise Campus France", desc: "Maîtrise complète de la procédure et des délais." },
        { title: "Réseau en France", desc: "Conseils pratiques pour votre installation sur place." },
      ],
    },
    // Testimonials
    testimonials: {
      label: "Témoignages",
      h2: "Ils ont réussi leur projet d'études",
      p: "Des centaines d'étudiants algériens nous ont fait confiance.",
      items: [
        {
          name: "Yasmine B.",
          role: "Master Marketing · Sorbonne",
          city: "Alger",
          quote: "Grâce à WR DEMARCHE, mon dossier Campus France a été accepté du premier coup. Un accompagnement rassurant à chaque étape.",
        },
        {
          name: "Karim L.",
          role: "Licence Informatique · Lyon 1",
          city: "Oran",
          quote: "L'équipe a préparé mon entretien Campus France comme un vrai pro. Visa obtenu sans aucun stress.",
        },
        {
          name: "Amira K.",
          role: "Master Droit · Aix-Marseille",
          city: "Constantine",
          quote: "Rapides, sérieux et très à l'écoute. Je recommande à toute étudiante algérienne qui veut étudier en France.",
        },
      ],
    },
    // Contact
    contact: {
      label: "Contactez-nous",
      h2: "Prêt à lancer votre projet d'études en France ?",
      p: "Écrivez-nous sur WhatsApp ou par email — un conseiller vous répond sous 24h.",
      cta1: "Contacter sur WhatsApp",
      cta2: "Envoyer un email",
      location: "Algérie",
    },
    // Footer
    footer: {
      rights: "Tous droits réservés.",
      sub: "Campus France Algérie",
    },
    // Dialog
    dialog: {
      title: "Demande —",
      desc: "Remplissez ce formulaire, notre équipe vous recontacte rapidement.",
      name: "Nom & Prénom",
      namePlaceholder: "Votre nom complet",
      email: "Email",
      emailPlaceholder: "vous@exemple.com",
      phone: "Téléphone",
      city: "Ville (Algérie)",
      cityPlaceholder: "Alger, Oran, ...",
      level: "Niveau d'études",
      levelPlaceholder: "Sélectionnez",
      university: "Université souhaitée en France",
      message: "Message (optionnel)",
      messagePlaceholder: "Précisez votre projet, vos questions...",
      submit: "Envoyer la demande",
      submitting: "Envoi...",
      successMsg: "Demande envoyée ! Nous vous recontactons sous 24h.",
      errorMsg: "Veuillez vérifier le formulaire",
      levels: ["Lycée", "Bac", "Licence", "Master", "Doctorat", "Autre"],
    },
  },
  en: {
    nav: {
      about: "About",
      services: "Services",
      why: "Why Us",
      testimonials: "Testimonials",
      contact: "Contact",
      cta: "Book a consultation",
    },
    hero: {
      badge: "Campus France Support · Algeria → France",
      h1a: "Succeed in your studies in",
      h1b: "France",
      sub: "Complete Campus France support for Algerian students — application, TCF, interview and visa, from start to your arrival in France.",
      cta1: "Book an appointment",
      cta2: "Our services",
      badge1: "Supported until visa obtained",
      badge2: "+500 students helped",
      badge3: "Response within 24h",
    },
    about: {
      label: "About WR DEMARCHE",
      h2: "Your trusted partner for studying in France",
      p: "WR DEMARCHE supports Algerian students at every step of the Campus France process. From building your application to obtaining your student visa, we provide professional, fast and reliable follow-up.",
      points: [
        "Personalised review of your Campus France application",
        "TCF preparation & appointment booking",
        "Coaching for the Campus France interview",
        "Follow-up until your student visa is granted",
      ],
      tag1: "Personalised support",
      tag2: "Followed until visa",
      stat: "Student satisfaction rate",
      imgAlt: "Students in a French university",
    },
    services: {
      label: "Our services",
      h2: "Clear offers, no surprises",
      p: "Click on a service to request support. Our team gets back to you within 24h.",
      popular: "POPULAR",
      request: "Request this service",
      more: "Need a tailor-made package?",
      contact: "Contact us",
      items: [
        {
          id: "campus-france",
          title: "Campus France Support",
          price: "16,000 DA",
          description: "Full management of your Campus France procedure, from A to Z.",
          features: [
            "Campus France application file",
            "Advice on choosing programs",
            "Campus France interview preparation",
            "Full follow-up until final decision",
          ],
        },
        {
          id: "rdv-tcf",
          title: "TCF Appointment",
          price: "2,000 DA",
          description: "We handle booking your TCF slot quickly.",
          features: [
            "Appointment booking assistance",
            "TCF session scheduling",
            "Appointment confirmation & reminder",
          ],
        },
      ],
    },
    why: {
      label: "Why choose us",
      h2: "The expertise that makes the difference",
      p: "We combine deep knowledge of the Campus France procedure with a real understanding of Algerian students to maximise your admission chances.",
      imgAlt: "Documents and passport for the visa process",
      items: [
        { title: "100% Algeria", desc: "Exclusively specialised for Algerian students." },
        { title: "Fast response", desc: "We get back to you within 24 working hours." },
        { title: "High success rate", desc: "Proven methodology across hundreds of files." },
        { title: "Personalised follow-up", desc: "A dedicated advisor from start to departure." },
        { title: "Campus France expertise", desc: "Full mastery of the procedure and timelines." },
        { title: "Network in France", desc: "Practical advice for settling in once you arrive." },
      ],
    },
    testimonials: {
      label: "Testimonials",
      h2: "They achieved their study goal",
      p: "Hundreds of Algerian students have trusted us.",
      items: [
        {
          name: "Yasmine B.",
          role: "Marketing Master · Sorbonne",
          city: "Algiers",
          quote: "Thanks to WR DEMARCHE, my Campus France application was accepted on the first try. Reassuring support at every step.",
        },
        {
          name: "Karim L.",
          role: "Computer Science Degree · Lyon 1",
          city: "Oran",
          quote: "The team prepared my Campus France interview like a real pro. Visa obtained stress-free.",
        },
        {
          name: "Amira K.",
          role: "Law Master · Aix-Marseille",
          city: "Constantine",
          quote: "Fast, serious and very attentive. I recommend to every Algerian student who wants to study in France.",
        },
      ],
    },
    contact: {
      label: "Contact us",
      h2: "Ready to launch your study project in France?",
      p: "Message us on WhatsApp or by email — an advisor will reply within 24h.",
      cta1: "Contact on WhatsApp",
      cta2: "Send an email",
      location: "Algeria",
    },
    footer: {
      rights: "All rights reserved.",
      sub: "Campus France Algeria",
    },
    dialog: {
      title: "Request —",
      desc: "Fill in this form and our team will get back to you quickly.",
      name: "Full Name",
      namePlaceholder: "Your full name",
      email: "Email",
      emailPlaceholder: "you@example.com",
      phone: "Phone",
      city: "City (Algeria)",
      cityPlaceholder: "Algiers, Oran, ...",
      level: "Study level",
      levelPlaceholder: "Select",
      university: "Desired university in France",
      message: "Message (optional)",
      messagePlaceholder: "Tell us about your project, your questions...",
      submit: "Send request",
      submitting: "Sending...",
      successMsg: "Request sent! We'll get back to you within 24h.",
      errorMsg: "Please check the form",
      levels: ["High School", "Bac", "Bachelor", "Master", "PhD", "Other"],
    },
  },
} as const;

type Translations = typeof translations;
type LangContextType = {
  lang: Lang;
  t: Translations[Lang];
  toggle: () => void;
};

const LangContext = createContext<LangContextType | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("fr");
  const toggle = () => setLang((l) => (l === "fr" ? "en" : "fr"));
  return (
    <LangContext.Provider value={{ lang, t: translations[lang], toggle }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LangProvider");
  return ctx;
}
