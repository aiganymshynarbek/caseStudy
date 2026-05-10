import { usePlan } from "../state/PlanContext";

type Props = {
  onOpen: (courseId: string) => void;
};

export function MyPlanPanel({ onOpen }: Props) {
  const { plan, courses, removeFromPlan, averageRating } = usePlan();
  const planCourses = plan
    .map((id) => courses.find((c) => c.id === id))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));
  const totalCredits = planCourses.reduce((s, c) => s + c.credits, 0);

  return (
    <div className="plan-panel">
      <header className="plan-head">
        <h3>My plan</h3>
        <span className="muted small">{totalCredits} credits</span>
      </header>
      {planCourses.length === 0 ? (
        <p className="muted small">
          No courses yet. Add or remove courses based on what you read — that
          behaviour change is what this prototype measures.
        </p>
      ) : (
        <ul className="plan-list">
          {planCourses.map((c) => {
            const avg = averageRating(c.id);
            return (
              <li key={c.id} className="plan-item">
                <div>
                  <button
                    className="link-button"
                    onClick={() => onOpen(c.id)}
                  >
                    <strong>{c.code}</strong> · {c.title}
                  </button>
                  <div className="muted small">
                    {avg !== null ? `★ ${avg.toFixed(1)}` : "no reviews yet"} · {c.credits} cr
                  </div>
                </div>
                <button
                  className="btn-tiny"
                  onClick={() => removeFromPlan(c.id)}
                  aria-label={`Remove ${c.code}`}
                >
                  ×
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
