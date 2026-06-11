import { memo } from "react";
import { motion } from "framer-motion";
import Button from "../ui/Button";

const ReviewSection = memo(function ReviewSection({ title, children, onEdit }) {
  return (
    <motion.div
      className="review-section"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      <h3>
        {title}
        <button className="edit-btn" onClick={onEdit}>
          Edit
        </button>
      </h3>
      {children}
    </motion.div>
  );
});

const ReviewStep = memo(function ReviewStep({
  data,
  onPrev,
  goToStep,
  onSubmit,
  loading,
}) {
  return (
    <div className="step-content">
      <ReviewSection title="Personal Info" onEdit={() => goToStep(1)}>
        <p>
          <strong>Name:</strong> {data.name}
        </p>
        <p>
          <strong>Email:</strong> {data.email}
        </p>
        <p>
          <strong>Age:</strong> {data.age}
        </p>
        <p>
          <strong>Gender:</strong> {data.gender}
        </p>
      </ReviewSection>

      <ReviewSection title="Preferences" onEdit={() => goToStep(2)}>
        <p>
          <strong>Technologies:</strong>{" "}
          {data.technologies.length > 0
            ? data.technologies.join(", ")
            : "None selected"}
        </p>
        <p>
          <strong>Experience:</strong> {data.experience || "Not specified"}
        </p>
      </ReviewSection>

      <ReviewSection title="Feedback" onEdit={() => goToStep(3)}>
        <p>
          <strong>Rating:</strong> {data.rating || "Not rated"}
        </p>
        <p>
          <strong>Comments:</strong> {data.comments || "No comments"}
        </p>
      </ReviewSection>

      <div className="button-group">
        <Button variant="secondary" onClick={onPrev}>
          Previous
        </Button>
        <Button onClick={onSubmit} loading={loading}>
          {loading ? "Submitting..." : "Submit"}
        </Button>
      </div>
    </div>
  );
});

export default ReviewStep;