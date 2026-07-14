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
import { useLang } from "@/lib/i18n";

export type Service = {
  id: string;
  title: string;
  price: string;
  description: string;
  features: string[];
  featured?: boolean;
};

export function ServiceFormDialog({
  service,
  open,
  onOpenChange,
}: {
  service: Service | null;
  open: boolean;
  onOpenChange: (o: boolean) => void;
}) {
  const { t } = useLang();
  const d = t.dialog;
  const [submitting, setSubmitting] = useState(false);
  const [level, setLevel] = useState("");

  const schema = z.object({
    fullName: z.string().trim().min(2, d.errorMsg).max(100),
    email: z.string().trim().email(d.errorMsg).max(200),
    phone: z.string().trim().min(6, d.errorMsg).max(30),
    city: z.string().trim().min(2, d.errorMsg).max(80),
    level: z.string().min(1, d.errorMsg),
    university: z.string().trim().max(150).optional().or(z.literal("")),
    message: z.string().max(800).optional().or(z.literal("")),
  });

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
      toast.error(parsed.error.issues[0]?.message ?? d.errorMsg);
      return;
    }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 800));
    setSubmitting(false);
    toast.success(d.successMsg);
    onOpenChange(false);
    setLevel("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl p-0 overflow-hidden">
        <div className="bg-gradient-primary text-primary-foreground px-6 py-5">
          <DialogHeader>
            <DialogTitle className="text-primary-foreground text-xl font-display">
              {d.title} {service?.title}
            </DialogTitle>
            <DialogDescription className="text-primary-foreground/85">
              {d.desc}
            </DialogDescription>
          </DialogHeader>
        </div>

        <form onSubmit={onSubmit} className="px-6 py-6 space-y-4 max-h-[70vh] overflow-y-auto">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="fullName">{d.name}</Label>
              <Input id="fullName" name="fullName" placeholder={d.namePlaceholder} required />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="email">{d.email}</Label>
              <Input id="email" name="email" type="email" placeholder={d.emailPlaceholder} required />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="phone">{d.phone}</Label>
              <Input id="phone" name="phone" type="tel" placeholder="+213 ..." required />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="city">{d.city}</Label>
              <Input id="city" name="city" placeholder={d.cityPlaceholder} required />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label>{d.level}</Label>
              <Select value={level} onValueChange={setLevel}>
                <SelectTrigger>
                  <SelectValue placeholder={d.levelPlaceholder} />
                </SelectTrigger>
                <SelectContent>
                  {d.levels.map((l) => (
                    <SelectItem key={l} value={l}>
                      {l}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="university">{d.university}</Label>
              <Input id="university" name="university" placeholder="Sorbonne, Lyon, ..." />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="service">Service</Label>
            <Input
              id="service"
              value={service ? `${service.title} — ${service.price}` : ""}
              readOnly
              className="bg-muted"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="message">{d.message}</Label>
            <Textarea
              id="message"
              name="message"
              placeholder={d.messagePlaceholder}
              rows={3}
            />
          </div>

          <Button
            type="submit"
            disabled={submitting}
            className="w-full h-12 bg-primary hover:bg-primary-glow text-base shadow-soft"
          >
            <Send size={18} className="mr-2" />
            {submitting ? d.submitting : d.submit}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
