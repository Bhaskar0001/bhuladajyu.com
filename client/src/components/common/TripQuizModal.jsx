import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, ArrowRight, Compass, RotateCcw } from 'lucide-react';
import { useEnquiry } from '../../context/EnquiryContext.jsx';

const QUESTIONS = [
  {
    id: 'who',
    prompt: 'Who is travelling?',
    options: [
      { value: 'solo', label: 'Solo traveller' },
      { value: 'couple', label: 'Couple getaway' },
      { value: 'family', label: 'Family trip' },
      { value: 'group', label: 'Friends / women-only / small group' },
    ],
  },
  {
    id: 'days',
    prompt: 'How many days do you have?',
    options: [
      { value: 'short', label: '2–3 days (long weekend)' },
      { value: 'mid', label: '4–5 days (regional immersion)' },
      { value: 'long', label: '6+ days (cross-region heritage / workation)' },
    ],
  },
  {
    id: 'vibe',
    prompt: 'What draws you most to the mountains?',
    options: [
      { value: 'village', label: 'Quiet village stays & Pahadi food' },
      { value: 'river', label: 'River valleys & scenic road trips' },
      { value: 'temple', label: 'Ancient stone temples & heritage' },
      { value: 'trek', label: 'Forest trails & Doodhatoli highlands' },
    ],
  },
];

function recommendCircuit(answers) {
  if (answers.vibe === 'trek') {
    return {
      title: 'Doodhatoli Highland Expedition',
      days: '5D/4N+ (Proposed)',
      reason: 'Best fit for oak forests, high ridges, Pilsain and Binsar Mahadev (Pauri Garhwal).',
    };
  }
  if (answers.vibe === 'temple' && answers.days === 'short') {
    return {
      title: 'Adi Badri & Gairsain Heritage Journey',
      days: '2D/1N (Proposed)',
      reason: 'Focused Chamoli Panch Badri heritage escape without rushing multiple districts.',
    };
  }
  if (answers.vibe === 'temple') {
    return {
      title: 'Sacred Heritage & Temple Trail',
      days: '5–7 Days (Proposed)',
      reason: 'Links sacred local shrines & Kalinka Mandir with optional Adi Badri or Garhwal extensions.',
    };
  }
  if (answers.vibe === 'river' && answers.days === 'short') {
    return {
      title: 'Marchula & Ramganga Valley Escape',
      days: '3D/2N (Proposed)',
      reason: 'Emerald river bends and sal forests just north of the Ramnagar gateway.',
    };
  }
  if (answers.vibe === 'river') {
    return {
      title: 'Corbett to BHULADAJYU',
      days: '5D/4N (Proposed)',
      reason: 'Scenic forest-to-village climb from Ramnagar & Marchula up to Local Village.',
    };
  }
  return {
    title: 'Real Kumaon — Off-Beat Villages Circuit',
    days: '4D/3N (Proposed)',
    reason: 'Our signature slow immersion across Local Village, Manila, Dotiyal, Sarainkhet and Kalinka Mandir.',
  };
}

export default function TripQuizModal() {
  const { quizOpen, closeQuiz, openEnquiry } = useEnquiry();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});

  const reset = () => {
    setStep(0);
    setAnswers({});
  };

  const handleSelect = (qId, val) => {
    const next = { ...answers, [qId]: val };
    setAnswers(next);
    setStep((s) => s + 1);
  };

  const done = step >= QUESTIONS.length;
  const rec = done ? recommendCircuit(answers) : null;

  return (
    <AnimatePresence>
      {quizOpen && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Find your BHULADAJYU journey"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeQuiz}
            className="absolute inset-0 bg-forest-deep/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-lg border border-gold/30 bg-cream p-7 shadow-2xl sm:p-9"
          >
            <button
              type="button"
              onClick={closeQuiz}
              aria-label="Close journey matcher"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center border border-forest/20 text-forest hover:bg-forest hover:text-cream"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="hk-eyebrow inline-flex items-center gap-1.5">
              <Compass className="h-3.5 w-3.5" />
              30-Second Journey Matcher
            </p>

            {!done ? (
              <div className="mt-4">
                <p className="text-[11px] uppercase tracking-[0.2em] text-charcoal/55">
                  Question {step + 1} of {QUESTIONS.length}
                </p>
                <h3 className="mt-2 font-serif text-3xl text-forest">
                  {QUESTIONS[step].prompt}
                </h3>

                <div className="mt-6 space-y-2.5">
                  {QUESTIONS[step].options.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => handleSelect(QUESTIONS[step].id, opt.value)}
                      className="flex w-full items-center justify-between border border-forest/20 bg-cream-soft px-4 py-3.5 text-left text-sm font-medium text-forest transition-colors hover:border-forest hover:bg-forest hover:text-cream"
                    >
                      {opt.label}
                      <ArrowRight className="h-4 w-4 opacity-70" />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mt-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-deep">
                  Suggested Starting Concept
                </p>
                <h3 className="mt-2 font-serif text-3xl text-forest">{rec.title}</h3>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.15em] text-earth">
                  {rec.days}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-charcoal/80">{rec.reason}</p>
                <p className="mt-3 text-xs text-charcoal/60">
                  Every circuit is proposed until we verify dates, roads and stays personally with you.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      closeQuiz();
                      openEnquiry({
                        selectedPackage: rec.title,
                        travelStyle: answers.who,
                        message: `Matched via Journey Quiz (${answers.who}, ${answers.days}, ${answers.vibe}).`,
                      });
                    }}
                    className="hk-btn-primary"
                  >
                    Enquire About This Route
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button type="button" onClick={reset} className="hk-btn-outline">
                    <RotateCcw className="h-3.5 w-3.5" />
                    Start Over
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
