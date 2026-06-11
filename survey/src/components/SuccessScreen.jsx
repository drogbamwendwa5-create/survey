export default function SuccessScreen({ resetForm }) {
  return (
    <div className="success">
      <div className="checkmark">&#10004;</div>
      <h2>Survey Submitted Successfully!</h2>
      <p>Thank you for your time and feedback. Your responses have been recorded.</p>
      <button onClick={resetForm}>Fill Again</button>
    </div>
  );
}