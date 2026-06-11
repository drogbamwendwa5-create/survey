import { useState, useEffect, useCallback, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";

import ProgressIndicator from "./components/ui/ProgressIndicator";
import PersonalInfoStep from "./components/steps/PersonalInfoStep";
import PreferencesStep from "./components/steps/PreferencesStep";
import FeedbackStep from "./components/steps/FeedbackStep";
import ReviewStep from "./components/steps/ReviewStep";
import SuccessScreen from "./components/SuccessScreen";

const INITIAL_DATA = {
  name: "",
  email: "",
  age: "",
  gender: "",
  technologies: [],
  experience: "",
  rating: "",
  comments: "",
};

const STEP_LABELS = ["Personal Info", "Preferences", "Feedback", "Review"];
const TOTAL_STEPS = 4;

const pageVariants = {
  initial: { opacity: 0, x: 50 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -50 },
};

const pageTransition = {
  type: "spring",
  stiffness: 300,
  damping: 30,
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const VALIDATION_RULES = {
  1: {
    name: (v) => (!v.trim() ? "Name is required" : v.trim().length < 2 ? "Name must be at least 2 characters" : null),
    email: (v) => {
      if (!v.trim()) return "Email is required";
      if (!EMAIL_REGEX.test(v.trim())) return "Enter a valid email address";
      return null;
    },
    age: (v) => {
      if (!v) return "Age is required";
      const n = Number(v);
      if (isNaN(n) || n < 1 || n > 120) return "Age must be between 1 and 120";
      return null;
    },
    gender: (v) => (!v ? "Gender is required" : null),
  },
  2: {
    technologies: (v) => (v.length === 0 ? "Select at least one technology" : null),
    experience: (v) => (!v ? "Experience level is required" : null),
  },
  3: {
    rating: (v) => (!v ? "Rating is required" : null),
  },
};

function validateStep(step, data) {
  const rules = VALIDATION_RULES[step];
  if (!rules) return [];
  const errors = [];
  for (const [field, rule] of Object.entries(rules)) {
    const err = rule(data[field]);
    if (err) errors.push(err);
  }
  return errors;
}

function getFieldErrors(step, data) {
  const rules = VALIDATION_RULES[step];
  if (!rules) return {};
  const fieldErrors = {};
  for (const [field, rule] of Object.entries(rules)) {
    const err = rule(data[field]);
    if (err) fieldErrors[field] = err;
  }
  return fieldErrors;
}

export default function FormWizard() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [dark, setDark] = useState(() => localStorage.getItem("darkMode") === "true");
  const [showResume, setShowResume] = useState(false);
  const [errors, setErrors] = useState([]);
  const [fieldErrors, setFieldErrors] = useState({});
  const [direction, setDirection] = useState(1);

  const [formData, setFormData] = useState(() => {
    try {
      const saved = localStorage.getItem("survey");
      if (saved) {
        const parsed = JSON.parse(saved);
        return { ...INITIAL_DATA, ...parsed };
      }
    } catch {
      // corrupted data, start fresh
    }
    return { ...INITIAL_DATA };
  });

  // Dark mode side effect
  useEffect(() => {
    document.body.classList.toggle("dark", dark);
    localStorage.setItem("darkMode", dark);
  }, [dark]);

  // Autosave — debounced to avoid excessive writes
  const saveTimerRef = useRef(null);
  useEffect(() => {
    clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      localStorage.setItem("survey", JSON.stringify(formData));
    }, 300);
    return () => clearTimeout(saveTimerRef.current);
  }, [formData]);

  // Check for saved progress on mount
  useEffect(() => {
    const saved = localStorage.getItem("survey");
    if (saved) {
      try {
        const data = JSON.parse(saved);
        const hasData = Object.values(data).some(
          (v) =>
            (Array.isArray(v) && v.length > 0) ||
            (typeof v === "string" && v.trim() !== "")
        );
        if (hasData) setShowResume(true);
      } catch {
        // ignore corrupted data
      }
    }
  }, []);

  // Validate current step whenever step or formData changes
  useEffect(() => {
    setErrors(validateStep(step, formData));
    setFieldErrors(getFieldErrors(step, formData));
  }, [step, formData]);

  // Memoized handlers to prevent unnecessary re-renders
  const updateField = useCallback((name, value) => {
    setFormData((prev) => {
      if (prev[name] === value) return prev;
      return { ...prev, [name]: value };
    });
  }, []);

  const nextStep = useCallback(() => {
    setDirection(1);
    setStep((prev) => Math.min(prev + 1, TOTAL_STEPS));
  }, []);

  const prevStep = useCallback(() => {
    setDirection(-1);
    setStep((prev) => Math.max(prev - 1, 1));
  }, []);

  const goToStep = useCallback((s) => {
    setDirection(s > step ? 1 : -1);
    setStep(s);
  }, [step]);

  const resetForm = useCallback(() => {
    setFormData({ ...INITIAL_DATA });
    setStep(1);
    setSubmitted(false);
    localStorage.removeItem("survey");
  }, []);

  const submitForm = useCallback(async () => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setLoading(false);
    setSubmitted(true);
    localStorage.removeItem("survey");
  }, []);

  const handleResume = useCallback((restart) => {
    setShowResume(false);
    if (restart) {
      setFormData({ ...INITIAL_DATA });
      setStep(1);
      localStorage.removeItem("survey");
    }
  }, []);

  const toggleDark = useCallback(() => {
    setDark((prev) => !prev);
  }, []);

  // Submitted state
  if (submitted) {
    return (
      <div className="card">
        <SuccessScreen resetForm={resetForm} />
      </div>
    );
  }

  const currentErrors = errors;
  const currentFieldErrors = fieldErrors;
  const stepKey = `step-${step}`;

  return (
    <>
      {/* Dark Mode Toggle */}
      <button
        className="dark-mode-toggle"
        onClick={toggleDark}
        aria-label="Toggle dark mode"
      >
        {dark ? "☀️" : "🌙"}
      </button>

      {/* Resume Dialog */}
      <AnimatePresence>
        {showResume && (
          <motion.div
            className="resume-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => handleResume(true)}
          >
            <motion.div
              className="resume-dialog"
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
            >
              <h2>📋 Resume Survey?</h2>
              <p>
                You have unsaved survey progress from a previous session.
                Would you like to continue where you left off?
              </p>
              <div className="button-group">
                <button
                  className="btn btn-outline"
                  onClick={() => handleResume(true)}
                >
                  Start Fresh
                </button>
                <button
                  className="btn btn-primary"
                  onClick={() => handleResume(false)}
                >
                  Resume
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="card">
        <ProgressIndicator step={step} totalSteps={TOTAL_STEPS} />
        <h2 className="step-title">{STEP_LABELS[step - 1]}</h2>

        {/* Validation summary */}
        <AnimatePresence>
          {currentErrors.length > 0 && (
            <motion.div
              className="validation-summary"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
            >
              <span>⚠️ {currentErrors.join(" · ")}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={stepKey}
            custom={direction}
            variants={pageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={pageTransition}
          >
            {step === 1 && (
              <PersonalInfoStep
                data={formData}
                onChange={updateField}
                onNext={nextStep}
                fieldErrors={currentFieldErrors}
                hasErrors={currentErrors.length > 0}
              />
            )}
            {step === 2 && (
              <PreferencesStep
                data={formData}
                onChange={updateField}
                onNext={nextStep}
                onPrev={prevStep}
                fieldErrors={currentFieldErrors}
                hasErrors={currentErrors.length > 0}
              />
            )}
            {step === 3 && (
              <FeedbackStep
                data={formData}
                onChange={updateField}
                onNext={nextStep}
                onPrev={prevStep}
                fieldErrors={currentFieldErrors}
                hasErrors={currentErrors.length > 0}
              />
            )}
            {step === 4 && (
              <ReviewStep
                data={formData}
                onPrev={prevStep}
                goToStep={goToStep}
                onSubmit={submitForm}
                loading={loading}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  );
}