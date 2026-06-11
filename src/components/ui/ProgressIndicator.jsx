import { memo } from "react";
import { motion } from "framer-motion";

const ProgressIndicator = memo(function ProgressIndicator({ step, totalSteps = 4 }) {
  return (
    <div className="progress-wrapper" style={{ "--active-step": step }}>
      {Array.from({ length: totalSteps }, (_, i) => {
        const stepNum = i + 1;
        const isCompleted = step > stepNum;
        const isActive = step === stepNum;
        const dotClass = isCompleted
          ? "dot completed"
          : isActive
          ? "dot active"
          : "dot";

        return (
          <motion.div
            key={stepNum}
            className={dotClass}
            initial={false}
            animate={isActive ? { scale: [1, 1.15, 1] } : { scale: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {isCompleted ? "✓" : stepNum}
          </motion.div>
        );
      })}
    </div>
  );
});

export default ProgressIndicator;