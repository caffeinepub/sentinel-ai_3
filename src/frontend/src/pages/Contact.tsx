import { CheckCircle, Mail, MessageSquare, Send, User } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { DashboardLayout } from "../components/Layout";

type FormState = "idle" | "submitting" | "success";

export function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [formState, setFormState] = useState<FormState>("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("submitting");
    await new Promise((r) => setTimeout(r, 800));
    setFormState("success");
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-2">
            Contact Us
          </h1>
          <p className="text-muted-foreground text-lg mb-8">
            Have a question, suggestion, or feedback? We'd love to hear from
            you.
          </p>
        </motion.div>

        {formState === "success" ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-10 text-center"
            data-ocid="contact-success"
          >
            <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
            <h2 className="font-display font-bold text-2xl text-foreground mb-2">
              Message sent!
            </h2>
            <p className="text-muted-foreground">
              We'll get back to you within 24 hours.
            </p>
            <button
              type="button"
              onClick={() => setFormState("idle")}
              className="mt-6 px-6 py-2.5 rounded-xl gradient-primary text-primary-foreground text-sm font-semibold glow-primary transition-smooth hover:scale-105"
            >
              Send another
            </button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-2xl border border-border/60 bg-card p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-foreground mb-1.5"
                >
                  <User className="w-3.5 h-3.5 inline mr-1.5" />
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg bg-muted/30 border border-border focus:border-primary focus:ring-1 focus:ring-primary/40 outline-none text-foreground placeholder:text-muted-foreground text-sm transition-smooth"
                  placeholder="Your name"
                  data-ocid="contact-name"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-foreground mb-1.5"
                >
                  <Mail className="w-3.5 h-3.5 inline mr-1.5" />
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg bg-muted/30 border border-border focus:border-primary focus:ring-1 focus:ring-primary/40 outline-none text-foreground placeholder:text-muted-foreground text-sm transition-smooth"
                  placeholder="you@example.com"
                  data-ocid="contact-email"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-foreground mb-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5 inline mr-1.5" />
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg bg-muted/30 border border-border focus:border-primary focus:ring-1 focus:ring-primary/40 outline-none text-foreground placeholder:text-muted-foreground text-sm transition-smooth resize-none"
                  placeholder="Tell us what's on your mind…"
                  data-ocid="contact-message"
                />
              </div>

              <button
                type="submit"
                disabled={formState === "submitting"}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl gradient-primary text-primary-foreground font-semibold text-sm glow-primary transition-smooth hover:scale-[1.02] disabled:opacity-60 disabled:scale-100"
                data-ocid="contact-submit"
              >
                <Send className="w-4 h-4" />
                {formState === "submitting" ? "Sending…" : "Send message"}
              </button>
            </form>
          </motion.div>
        )}
      </div>
    </DashboardLayout>
  );
}
