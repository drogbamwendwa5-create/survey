import { memo } from "react";
import Input from "../ui/Input";
import Select from "../ui/Select";
import Button from "../ui/Button";

const GENDER_OPTIONS = ["Male", "Female", "Other"];

const PersonalInfoStep = memo(function PersonalInfoStep({
  data,
  onChange,
  onNext,
  fieldErrors = {},
  hasErrors = false,
}) {
  return (
    <div className="step-content">
      <Input
        label="Full Name"
        name="name"
        value={data.name}
        onChange={onChange}
        placeholder="Enter your full name"
        error={fieldErrors.name}
      />
      <Input
        label="Email Address"
        name="email"
        type="email"
        value={data.email}
        onChange={onChange}
        placeholder="you@example.com"
        error={fieldErrors.email}
      />
      <Input
        label="Age"
        name="age"
        type="number"
        value={data.age}
        onChange={onChange}
        placeholder="Enter your age (1-120)"
        min="1"
        max="120"
        error={fieldErrors.age}
      />
      <Select
        label="Gender"
        name="gender"
        value={data.gender}
        onChange={onChange}
        options={GENDER_OPTIONS}
        placeholder="Select your gender"
        error={fieldErrors.gender}
      />

      <div className="button-group">
        <Button onClick={onNext} disabled={hasErrors}>
          Next
        </Button>
      </div>
    </div>
  );
});

export default PersonalInfoStep;