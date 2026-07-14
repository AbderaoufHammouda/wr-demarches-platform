import { useState } from "react";
import { z } from "zod";
import { Send } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import type { Service } from "./Services";

const schema = z.object({
  fullName: z.string().trim().min(2, "Nom requis").max(100),
  email: z.string().trim().email("Email invalide").max(200),
  phone: z.string().trim().min(6, "Numéro requis").max(30),
  city: z.string().trim().min(2, "Ville requise").max(80),
  level: z.string().min(1, "Niveau requis"),
  university: z.string().trim().max(150).optional().or(z.literal("")),
  message: z.string().max(800).optional().or(z.literal("")),
});

const levels = ["Lycée", "Bac", "Licence", "Master", "Doctorat", "Autre"];

export function ServiceFormDialog({
  service,
  open,
  onOpenChange,
}: {
  service: Service | null;
  open: boolean;
  onOpenChange: (o: boolean) => void;
}) {
  const [submitting, setSubmitting] = useState(false);
  const [level, setLevel] = useState("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const data = {
      fullName: String(form.get("fullName") || ""),
      email: String(form.get("email") || ""),
      phone: String(form.get("phone") || ""),
      city: String(form.get("city") || ""),
      level,
      university: String(form.get("university") || ""),
      message: String(form.get("message") || ""),
    };
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Veuillez vérifier le formulaire");
      return;
    }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 800));
    setSubmitting(false);
    toast.success("Demande envoyée ! Nous vous recontactons sous 24h.");
    onOpenChange(false);
    setLevel("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl p-0 overflow-hidden">
        <div className="bg-gradient-primary text-primary-foreground px-6 py-5">
          <DialogHeader>
            <DialogTitle className="text-primary-foreground text-xl font-display">
              Demande — {service?.title}
            </DialogTitle>
            <DialogDescription className="text-primary-foreground/85">
              Remplissez ce formulaire, notre équipe vous recontacte rapidement.
            </DialogDescription>
          </DialogHeader>
        </div>

        <form onSubmit={onSubmit} className="px-6 py-6 space-y-4 max-h-[70vh] overflow-y-auto">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="fullName">Nom & Prénom</Label>
              <Input id="fullName" name="fullName" placeholder="Votre nom complet" required />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" placeholder="vous@exemple.com" required />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="phone">Téléphone</Label>
              <Input id="phone" name="phone" type="tel" placeholder="+213 ..." required />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="city">Ville (Algérie)</Label>
              <Input id="city" name="city" placeholder="Alger, Oran, ..." required />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label>Niveau d'études</Label>
              <Select value={level} onValueChange={setLevel}>
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionnez" />
                </SelectTrigger>
                <SelectContent>
                  {levels.map((l) => (
                    <SelectItem key={l} value={l}>
                      {l}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="university">Université souhaitée en France</Label>
              <Input id="university" name="university" placeholder="Sorbonne, Lyon, ..." />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="service">Service choisi</Label>
            <Input
              id="service"
              value={service ? `${service.title} — ${service.price}` : ""}
              readOnly
              className="bg-muted"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="message">Message (optionnel)</Label>
            <Textarea
              id="message"
              name="message"
              placeholder="Précisez votre projet, vos questions..."
              rows={3}
            />
          </div>

          <Button
            type="submit"
            disabled={submitting}
            className="w-full h-12 bg-primary hover:bg-primary-glow text-base shadow-soft"
          >
            <Send size={18} className="mr-2" />
            {submitting ? "Envoi..." : "Envoyer la demande"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
