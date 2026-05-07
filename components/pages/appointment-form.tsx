"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { MagneticButton } from "@/components/ui/magnetic-button";

const fields = [
  { label: "Name", type: "text", placeholder: "Your full name" },
  { label: "Phone", type: "tel", placeholder: "+91" },
  { label: "Wedding Date", type: "text", placeholder: "Month / date / year" },
  { label: "Primary Event", type: "text", placeholder: "Baraat, reception, cocktail..." }
];

export function AppointmentForm() {
  const [sent, setSent] = useState(false);

  return (
    <div className="relative overflow-hidden border border-ivory/10 bg-charcoal p-5 text-ivory shadow-black-veil sm:p-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_0%,rgba(166,124,82,0.18),transparent_30%)]" />
      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {sent ? (
            <motion.div
              key="thanks"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              className="py-8"
            >
              <CheckCircle2 className="mb-8 size-10 text-champagne" />
              <p className="eyebrow mb-4">Request Received</p>
              <h3 className="font-serif text-5xl leading-none">Your styling request is noted.</h3>
              <p className="mt-5 max-w-xl text-sm leading-7 text-ivory/62">
                The atelier team would follow up with availability, fitting rhythm,
                and a first wardrobe direction.
              </p>
              <MagneticButton
                onClick={() => setSent(false)}
                variant="light"
                className="mt-8"
                icon={false}
              >
                Send Another Request
              </MagneticButton>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              onSubmit={(event) => {
                event.preventDefault();
                setSent(true);
              }}
              className="space-y-5"
            >
              <div>
                <p className="eyebrow mb-4">Private Appointment</p>
                <h2 className="font-serif text-5xl leading-none text-balance sm:text-6xl">
                  Tell us where the story begins.
                </h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {fields.map((field) => (
                  <label key={field.label} className="block">
                    <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-ivory/42">
                      {field.label}
                    </span>
                    <input
                      required
                      type={field.type}
                      placeholder={field.placeholder}
                      className="h-14 w-full border border-ivory/10 bg-white/[0.045] px-4 text-sm text-ivory outline-none transition placeholder:text-ivory/28 focus:border-champagne/45"
                    />
                  </label>
                ))}
              </div>
              <label className="block">
                <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-ivory/42">
                  Wardrobe Notes
                </span>
                <textarea
                  placeholder="Sherwani, tuxedo, family styling, number of events..."
                  rows={5}
                  className="w-full resize-none border border-ivory/10 bg-white/[0.045] px-4 py-4 text-sm text-ivory outline-none transition placeholder:text-ivory/28 focus:border-champagne/45"
                />
              </label>
              <MagneticButton type="submit" variant="light">
                Request Appointment
              </MagneticButton>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
