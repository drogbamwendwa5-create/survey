import { memo } from "react";
import Select from "../ui/Select";
import Textarea from "../ui/Textarea";
import Button from "../ui/Button";

const RATING_OPTIONS = [
  { value: "1", label: "⭐ 1 - Poor" },
  { value: "2", label: "⭐⭐ 2 - Fair" },
  { value: "3", label: "⭐⭐⭐ 3 - Good" },
  { value: "4", label: "⭐⭐⭐⭐ 4 - Very Good" },
  { value: "5", label: "⭐⭐⭐⭐⭐ 5 - Excellent" },
];

const FeedbackStep = memo(function FeedbackStep({
  data,
  onChange,
  onNext,
  onPrev,
  fieldErrors = {},
  hasErrors = false,
}) {
  return (
    <div className="step-content">
      <Select
        label="Overall Rating"
        name="rating"
        value={data.rating}
        onChange={onChange}
        options={RATING_OPTIONS}
        placeholder="Select your rating"
        error={fieldErrors.rating}
      />

      <Textarea
        label="Additional Comments (optional)"
        name="comments"
        value={data.comments}
        onChange={onChange}
        placeholder="Tell us more about your experience..."
        rows={4}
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

export default FeedbackStep;