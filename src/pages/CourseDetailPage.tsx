import { ReviewItem } from "../components/ReviewItem";
import { ReviewForm } from "../components/ReviewForm";
import { usePlan } from "../state/PlanContext";

type Props = {
  courseId: string;
  onBack: () => void;
};

export function CourseDetailPage({ courseId, onBack }: Props) {
  const {
    courses,
    reviewsFor,
    averageRating,
    reviewCount,
    isInPlan,
    addToPlan,
    removeFromPlan,
  } = usePlan();
  const course = courses.find((c) => c.id === courseId);

  if (!course) {
    return (
      <section>
        <button className="btn-secondary" onClick={onBack}>
          ← Back
        </button>
        <p className="empty">Course not found.</p>
      </section>
    );
  }

  const avg = averageRating(course.id);
  const count = reviewCount(course.id);
  const reviews = reviewsFor(course.id);
  const inPlan = isInPlan(course.id);

  return (
    <section>
      <button className="btn-secondary" onClick={onBack}>
        ← Back to list
      </button>

      <header className="detail-head">
        <div>
          <div className="course-code">{course.code}</div>
          <h2>{course.title}</h2>
          <div className="course-meta">
            {course.faculty} · Semester {course.semester} · {course.credits} credits
          </div>
        </div>
        <div className="detail-actions">
          {avg === null ? (
            <span className="badge-new">New · no reviews yet</span>
          ) : (
            <div className="big-rating">
              <span className="stars">★ {avg.toFixed(1)}</span>
              <span className="muted small">{count} review{count === 1 ? "" : "s"}</span>
            </div>
          )}
          {inPlan ? (
            <button
              className="btn-danger"
              onClick={() => removeFromPlan(course.id)}
            >
              Remove from my plan
            </button>
          ) : (
            <button
              className="btn-primary"
              onClick={() => addToPlan(course.id)}
            >
              Add to my plan
            </button>
          )}
        </div>
      </header>

      <p className="course-desc lead">{course.description}</p>

      <div className="detail-grid">
        <div>
          <h3>What students said</h3>
          {reviews.length === 0 ? (
            <p className="muted">
              No reviews yet. Be the first — but remember low-n ratings can be
              misleading.
            </p>
          ) : (
            <ul className="review-list">
              {reviews.map((r) => (
                <ReviewItem key={r.id} review={r} />
              ))}
            </ul>
          )}
        </div>

        <ReviewForm courseId={course.id} />
      </div>
    </section>
  );
}
