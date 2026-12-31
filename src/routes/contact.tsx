import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useForm, type Resolver } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner";
import { Mail, MapPin, Send, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>) => ({
    paper: typeof search.paper === "string" ? search.paper : "",
  }),
  head: () => ({
    meta: [
      { title: "Contact — Abbah Consulting" },
      {
        name: "description",
        content:
          "Tell us about the work you want done. Send a project brief to Abbah Consulting and we'll be in touch.",
      },
      { property: "og:title", content: "Contact Abbah Consulting" },
      {
        property: "og:description",
        content: "Send us a project brief — name, email, and a description of the work.",
      },
    ],
  }),
  component: ContactPage,
});

const MAX_WORDS = 1000;

function countWords(text: string) {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

const schema = z.object({
  paperTitle: z.string().trim().max(255).optional(),
  name: z
    .string()
    .trim()
    .min(2, { message: "Please enter your name." })
    .max(120, { message: "Name must be under 120 characters." }),
  email: z
    .string()
    .trim()
    .email({ message: "Enter a valid email address." })
    .max(255, { message: "Email must be under 255 characters." }),
  description: z
    .string()
    .trim()
    .min(20, { message: "Tell us a little more — at least a couple of sentences." })
    .max(8000, { message: "Description is too long." })
    .refine((val) => countWords(val) <= MAX_WORDS, {
      message: `Please keep the description to ${MAX_WORDS} words or fewer.`,
    }),
});

type FormValues = z.infer<typeof schema>;

const zodFormResolver: Resolver<FormValues> = async (values) => {
  const result = schema.safeParse(values);
  if (result.success) {
    return { values: result.data, errors: {} };
  }
  const errors: Record<string, { type: string; message: string }> = {};
  for (const issue of result.error.issues) {
    const key = issue.path.join(".") || "form";
    if (!errors[key]) {
      errors[key] = { type: issue.code ?? "validation", message: issue.message };
    }
  }
  return { values: {} as FormValues, errors: errors as never };
};

function ContactPage() {
  const [submitting, setSubmitting] = useState(false);
  const { paper } = Route.useSearch();

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodFormResolver,
    defaultValues: { name: "", email: "", paperTitle: paper, description: "" },
    mode: "onTouched",
  });

  useEffect(() => {
    if (paper) {
      reset((values) => ({
        ...values,
        paperTitle: paper,
        description: values.description || `I would like to request "${paper}".`,
      }));
    }
  }, [paper, reset]);

  const description = watch("description") ?? "";
  const wordCount = useMemo(() => countWords(description), [description]);
  const overLimit = wordCount > MAX_WORDS;

  const onSubmit = async (values: FormValues) => {
    setSubmitting(true);
    try {
      const endpoint = (import.meta.env as ImportMetaEnv & { VITE_CONTACT_REQUEST_ENDPOINT?: string })
        .VITE_CONTACT_REQUEST_ENDPOINT;
      if (!endpoint) {
        toast.error("Submission is not configured", {
          description: "Please try again later. This request was not sent.",
        });
        return;
      }
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error(`Submission failed with status ${response.status}`);
      toast.success("Brief received", {
        description: `Thanks, ${values.name.split(" ")[0]}. Your request was submitted successfully.`,
      });
      reset();
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="relative bg-hero">
        <div className="absolute inset-0 grid-lines opacity-60 pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10 pt-24 pb-16 lg:pt-32">
          <div className="text-xs uppercase tracking-widest text-gold">Contact</div>
          <h1 className="mt-3 font-display text-5xl lg:text-7xl max-w-4xl text-balance">
            Tell us about the work.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            The clearer the brief, the sharper our first response. Up to 1,000 words —
            give us context, constraints, and the outcome you're chasing.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-16">
        <div className="grid lg:grid-cols-12 gap-10">
          {/* FORM */}
          <motion.form
            onSubmit={handleSubmit(onSubmit)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-8 rounded-3xl border border-border/60 bg-card/50 p-8 lg:p-10 shadow-elevated"
            noValidate
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <Label htmlFor="name">Your name</Label>
                <Input
                  id="name"
                  placeholder="e.g. Adaeze Okafor"
                  className="mt-2 bg-background/60"
                  {...register("name")}
                />
                {errors.name && (
                  <p className="mt-2 text-xs text-destructive">{errors.name.message}</p>
                )}
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@company.com"
                  className="mt-2 bg-background/60"
                  {...register("email")}
                />
                {errors.email && (
                  <p className="mt-2 text-xs text-destructive">{errors.email.message}</p>
                )}
              </div>
            </div>

            {paper && (
              <div className="mt-6">
                <Label htmlFor="paperTitle">Requested paper</Label>
                <Input
                  id="paperTitle"
                  readOnly
                  className="mt-2 bg-background/60"
                  {...register("paperTitle")}
                />
              </div>
            )}

            <div className="mt-6">
              <div className="flex items-end justify-between gap-4">
                <Label htmlFor="description">
                  {paper ? "Reason for requesting this paper" : "Project description"} <span className="text-muted-foreground font-normal">(up to 1,000 words)</span>
                </Label>
                <span
                  className={`text-xs font-mono ${
                    overLimit ? "text-destructive" : "text-muted-foreground"
                  }`}
                >
                  {wordCount} / {MAX_WORDS}
                </span>
              </div>
              <Textarea
                id="description"
                rows={12}
                placeholder="What's the business? What are you trying to achieve? What's getting in the way? Any timeline or budget context helps."
                className="mt-2 bg-background/60 resize-y min-h-[260px] leading-relaxed"
                {...register("description")}
              />
              {errors.description && (
                <p className="mt-2 text-xs text-destructive">{errors.description.message}</p>
              )}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
              <p className="text-xs text-muted-foreground flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-teal" />
                We treat every brief as confidential.
              </p>
              <Button
                type="submit"
                size="lg"
                disabled={submitting || overLimit}
                className="bg-gold-gradient text-primary-foreground shadow-gold hover:opacity-90"
              >
                {submitting ? "Sending…" : (
                  <>
                    Send brief <Send className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </div>
          </motion.form>

          {/* SIDE PANEL */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="rounded-2xl border border-border/60 bg-card/40 p-7">
              <div className="text-xs uppercase tracking-widest text-gold mb-4">What happens next</div>
              <ol className="space-y-4 text-sm text-muted-foreground">
                <li className="flex gap-3">
                  <span className="font-mono text-gold">01</span>
                  <span>We read your brief properly — usually same business day.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-gold">02</span>
                  <span>We come back with clarifying questions or a short proposed approach.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-gold">03</span>
                  <span>If it's a fit, we book a 30-minute consultation and scope the work.</span>
                </li>
              </ol>
            </div>

            <div className="rounded-2xl border border-border/60 bg-card/40 p-7">
              <div className="text-xs uppercase tracking-widest text-gold mb-4">Direct</div>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3 text-muted-foreground">
                  <Mail className="h-4 w-4 mt-0.5 text-teal" />
                  <span>Email coming soon — please use the form for now.</span>
                </div>
                <div className="flex items-start gap-3 text-muted-foreground">
                  <MapPin className="h-4 w-4 mt-0.5 text-teal" />
                  <span>Operating from Nigeria, working with clients across West Africa.</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
