"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, RotateCcw, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { MagneticButton } from "@/components/ui/magnetic-button";

const questions = [
  {
    id: "occasion",
    label: "Primary Event",
    prompt: "Where should the look create the most memory?",
    options: ["Baraat", "Reception", "Cocktail", "Mehendi"]
  },
  {
    id: "persona",
    label: "Presence",
    prompt: "What should the room feel when you enter?",
    options: ["Royal", "Modern", "Quiet", "Experimental"]
  },
  {
    id: "silhouette",
    label: "Silhouette",
    prompt: "Choose the energy of the cut.",
    options: ["Structured", "Flowing", "Layered", "Minimal"]
  },
  {
    id: "palette",
    label: "Color",
    prompt: "Which palette feels closest to you?",
    options: ["Ivory Bronze", "Emerald Black", "Champagne", "Deep Maroon"]
  }
];

type Answers = Record<string, string>;

export function AiStylistQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const current = questions[step];
  const complete = Object.keys(answers).length === questions.length;

  const result = useMemo(() => {
    const occasion = answers.occasion;
    const persona = answers.persona;
    const palette = answers.palette;

    if (occasion === "Baraat" || persona === "Royal") {
      return {
        title: "The Processional Sherwani",
        direction:
          "A sculpted ivory sherwani with antique bronze embroidery, ceremonial safa styling, pearl-toned accessories, and confident volume.",
        pieces: "Sherwani / Safa / Mojari / Layered mala",
        palette: palette || "Ivory Bronze"
      };
    }

    if (occasion === "Cocktail" || persona === "Experimental") {
      return {
        title: "The Midnight Indo-Western",
        direction:
          "A black or emerald layered jacket with asymmetric closure, tonal embroidery, sharp trousers, and one unexpected jewelry note.",
        pieces: "Indo-western jacket / Tailored trouser / Statement brooch",
        palette: palette || "Emerald Black"
      };
    }

    if (occasion === "Reception" || persona === "Quiet") {
      return {
        title: "The Tuxedo Noir",
        direction:
          "A velvet or wool tuxedo with satin restraint, clean shirt styling, and a silhouette that lets posture do the speaking.",
        pieces: "Tuxedo / Satin bow / Patent footwear / Pocket square",
        palette: palette || "Champagne"
      };
    }

    return {
      title: "The Soft Ceremony Bandhgala",
      direction:
        "A breathable bandhgala or kurta set with subtle texture, relaxed tailoring, and color that feels intimate in daylight.",
      pieces: "Bandhgala / Kurta / Textured stole / Soft loafers",
      palette: palette || "Ivory Bronze"
    };
  }, [answers]);

  const choose = (value: string) => {
    setAnswers((prev) => ({ ...prev, [current.id]: value }));
    window.setTimeout(() => {
      setStep((prev) => Math.min(prev + 1, questions.length - 1));
    }, 180);
  };

  const reset = () => {
    setAnswers({});
    setStep(0);
  };

  return (
    <section className="bg-charcoal py-24 text-ivory sm:py-32">
      <div className="container-lux grid gap-10 lg:grid-cols-[0.78fr_1fr] lg:items-start">
        <div className="lg:sticky lg:top-28">
          <p className="eyebrow mb-5">AI Stylist Quiz</p>
          <h2 className="font-serif text-5xl leading-none text-balance sm:text-7xl">
            Find the mood before the fitting.
          </h2>
          <p className="mt-6 max-w-lg text-sm leading-7 text-ivory/58">
            A private-client style ritual that translates personality, event,
            color, and silhouette into a Jain Collections direction.
          </p>
        </div>

        <div className="relative overflow-hidden border border-ivory/10 bg-matte/72 p-5 shadow-black-veil sm:p-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_12%,rgba(166,124,82,0.16),transparent_28%)]" />
          <div className="relative z-10">
            <div className="mb-8 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-champagne/78">
                <Sparkles className="size-4" />
                Style Intelligence
              </span>
              <span className="text-xs uppercase tracking-[0.18em] text-ivory/38">
                {Object.keys(answers).length}/{questions.length}
              </span>
            </div>

            <div className="mb-8 h-px bg-ivory/10">
              <motion.div
                className="h-px bg-champagne"
                animate={{ width: `${(Object.keys(answers).length / questions.length) * 100}%` }}
                transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
              />
            </div>

            <AnimatePresence mode="wait">
              {!complete ? (
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -18 }}
                  transition={{ duration: 0.45, ease: [0.19, 1, 0.22, 1] }}
                >
                  <p className="mb-3 text-xs uppercase tracking-[0.2em] text-bronze">
                    {current.label}
                  </p>
                  <h3 className="font-serif text-4xl leading-tight sm:text-5xl">
                    {current.prompt}
                  </h3>
                  <div className="mt-8 grid gap-3 sm:grid-cols-2">
                    {current.options.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => choose(option)}
                        className="group flex min-h-20 items-center justify-between border border-ivory/10 bg-white/[0.035] px-5 py-4 text-left text-sm font-semibold text-ivory/78 transition hover:border-champagne/45 hover:bg-white/[0.07]"
                      >
                        {option}
                        <span className="grid size-7 place-items-center rounded-full border border-ivory/12 text-ivory/35 transition group-hover:border-champagne/45 group-hover:text-champagne">
                          <Check className="size-4" />
                        </span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, ease: [0.19, 1, 0.22, 1] }}
                  className="grid gap-8 lg:grid-cols-[0.72fr_0.5fr]"
                >
                  <div>
                    <p className="mb-3 text-xs uppercase tracking-[0.2em] text-champagne">
                      Recommended Direction
                    </p>
                    <h3 className="font-serif text-5xl leading-none text-balance sm:text-6xl">
                      {result.title}
                    </h3>
                    <p className="mt-6 text-base leading-8 text-ivory/66">{result.direction}</p>
                  </div>
                  <div className="border border-ivory/10 bg-white/[0.035] p-5">
                    <p className="text-xs uppercase tracking-[0.18em] text-ivory/42">Palette</p>
                    <p className="mt-3 font-serif text-3xl text-champagne">{result.palette}</p>
                    <div className="my-6 h-px bg-ivory/10" />
                    <p className="text-xs uppercase tracking-[0.18em] text-ivory/42">Pieces</p>
                    <p className="mt-3 text-sm leading-7 text-ivory/68">{result.pieces}</p>
                    <div className="mt-8 flex flex-col gap-3">
                      <MagneticButton href="/appointment" variant="light">
                        Reserve A Fitting
                      </MagneticButton>
                      <button
                        type="button"
                        onClick={reset}
                        className="inline-flex items-center justify-center gap-2 rounded-full border border-ivory/10 px-5 py-3 text-sm text-ivory/62 transition hover:border-champagne/35 hover:text-ivory"
                      >
                        <RotateCcw className="size-4" />
                        Retake quiz
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
