import { Course, usePlan } from "../state/PlanContext";

type Props = {
  course: Course;
  onOpen: (courseId: string) => void;
};

export function CourseCard({ course, onOpen }: Props) {
  const { averageRating, reviewCount, isInPlan, addToPlan, removeFromPlan } =
    usePlan();
  const avg = averageRating(course.id);
  const count = reviewCount(course.id);
  const inPlan = isInPlan(course.id);

  return (
    <article className="course-card">
      <header className="course-card-head">
        <div className="course-code">{course.code}</div>
        <div className="course-rating">
          {avg === null ? (
            <span className="badge-new">New · no reviews</span>
          ) : (
            <>
              <span className="stars">★ {avg.toFixed(1)}</span>
              <span className="muted">({count})</span>
            </>
          )}
        </div>
      </header>
      <h3 className="course-title" onClick={() => onOpen(course.id)} role="button">
        {course.title}
      </h3>
      <div className="course-meta">
        {course.faculty} · Semester {course.semester} · {course.credits} credits
      </div>
      <p className="course-desc">{course.description}</p>
      <div className="course-actions">
        <button className="btn-secondary" onClick={() => onOpen(course.id)}>
          Read reviews
        </button>
        {inPlan ? (
          <button
            className="btn-danger"
            onClick={() => removeFromPlan(course.id)}
          >
            Remove from plan
          </button>
        ) : (
          <button className="btn-primary" onClick={() => addToPlan(course.id)}>
            Add to my plan
          </button>
        )}
      </div>
    </article>
  );
}
