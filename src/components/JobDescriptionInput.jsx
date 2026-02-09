export default function JobDescriptionInput({ value, onChange }) {
  return (
    <textarea
      placeholder="Paste Job Description here..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
