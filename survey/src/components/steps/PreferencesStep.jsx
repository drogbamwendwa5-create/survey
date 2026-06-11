import { memo, useCallback } from "react";
import { motion } from "framer-motion";
import Select from "../ui/Select";
import Button from "../ui/Button";

const TECH_CATEGORIES = [
  {
    label: "Frontend",
    options: ["React", "Vue", "Angular", "Svelte"],
  },
  {
    label: "Backend",
    options: ["Node.js", "Python", "Go", "Java", "Rust"],
  },
  {
    label: "Other",
    options: ["Docker", "Kubernetes", "GraphQL", "Redis"],
  },
];

const FLATTENED_TECH_OPTIONS = TECH_CATEGORIES.flatMap((cat) => cat.options);

const EXPERIENCE_OPTIONS = [
  { value: "beginner", label: "Beginner (0-1 years)" },
  { value: "intermediate", label: "Intermediate (1-3 years)" },
  { value: "advanced", label: "Advanced (3-5 years)" },
  { value: "expert", label: "Expert (5+ years)" },
];

const PreferencesStep = memo(function PreferencesStep({
  data,
  onChange,
  onNext,
  onPrev,
  fieldErrors = {},
  hasErrors = false,
}) {
  const handleToggle = useCallback(
    (tech) => {
      const updated = data.technologies.includes(tech)
        ? data.technologies.filter((t) => t !== tech)
        : [...data.technologies, tech];
      onChange("technologies", updated);
    },
    [data.technologies, onChange]
  );

  return (
    <div className="step-content">
      {/* Technology Selection */}
      <div className="form-group">
        <label>Technologies you work with</label>
        <p className="field-hint">
          Select all that apply — chosen: {data.technologies.length}
        </p>

        <div className="tech-categories">
          {TECH_CATEGORIES.map((category) => (
            <div key={category.label} className="tech-category">
              <span className="tech-category-label">{category.label}</span>
              <div className="tech-pills">
                {category.options.map((tech) => {
                  const selected = data.technologies.includes(tech);
                  return (
                    <motion.button
                      key={tech}
                      type="button"
                      className={`tech-pill${selected ? " selected" : ""}`}
                      onClick={() => handleToggle(tech)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      aria-pressed={selected}
                    >
                      {selected ? "✓ " : "+ "}
                      {tech}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {fieldErrors.technologies && (
          <span className="error">{fieldErrors.technologies}</span>
        )}
      </div>

      {/* Experience Level */}
      <Select
        label="Experience Level"
        name="experience"
        value={data.experience}
        onChange={onChange}
        options={EXPERIENCE_OPTIONS}
        placeholder="Select your experience level"
        error={fieldErrors.experience}
      />

      <div className="button-group">
        <Button variant="secondary" onClick={onPrev}>
          Previous
        </Button>
        <Button onClick={onNext} disabled={hasErrors}>
          Next
        </Button>
      </div>
    </div>
  );
});

export default PreferencesStep;