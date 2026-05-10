import { useState } from "react";
import { usePlan } from "../state/PlanContext";

export function ReviewForm({ courseId }: { courseId: string }) {
  const { addReview } = usePlan();
  const [rating, setRating] = useState(5);
  const [year, setYear] = useState("Year 3");
  const [text, setText] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim().length < 10) return;
    addReview({ courseId, rating, year, text: text.trim() });
    setText("");
    setRating(5);
    setSubmitted(true);
    window.setTimeout(() => setSubmitted(false), 2500);
  };

  return (
    <form className="review-form" onSubmit={submit}>
      <h3>Write a review</h3>
      <p className="muted small">
        Posted anonymously. Only your year of study is shown.
      </p>
      <div className="form-row">
        <label>
          Rating
          <select
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
          >
            {[5, 4, 3, 2, 1].map((n) => (
              <option key={n} value={n}>
                {"★".repeat(n)}
              </option>
            ))}
          </select>
        </label>
        <label>
          Year
          <select value={year} onChange={(e) => setYear(e.target.value)}>
            {["Year 1", "Year 2", "Year 3", "Year 4", "Year 5"].map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </label>
      </div>
      <textarea
        placeholder="What was workload, teaching quality, and grading like? (≥10 chars)"
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={4}
      />
      <div className="form-actions">
        <button className="btn-primary" type="submit" disabled={text.trim().length < 10}>
          Post review
        </button>
        {submitted && <span className="form-confirm">Posted — average updated.</span>}
      </div>
    </form>
  );
}
