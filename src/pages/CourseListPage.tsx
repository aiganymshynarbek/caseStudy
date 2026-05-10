import { useMemo, useState } from "react";
import { CourseCard } from "../components/CourseCard";
import { Filters, FilterState } from "../components/Filters";
import { usePlan } from "../state/PlanContext";

type Props = {
  onOpen: (courseId: string) => void;
};

export function CourseListPage({ onOpen }: Props) {
  const { courses, averageRating } = usePlan();
  const [filters, setFilters] = useState<FilterState>({
    query: "",
    faculty: "",
    semester: "",
    minRating: 0,
  });

  const faculties = useMemo(
    () => Array.from(new Set(courses.map((c) => c.faculty))).sort(),
    [courses]
  );
  const semesters = useMemo(
    () =>
      Array.from(new Set(courses.map((c) => c.semester))).sort((a, b) => a - b),
    [courses]
  );

  const filtered = courses.filter((c) => {
    if (filters.faculty && c.faculty !== filters.faculty) return false;
    if (filters.semester && String(c.semester) !== filters.semester) return false;
    if (filters.query) {
      const q = filters.query.toLowerCase();
      if (
        !c.code.toLowerCase().includes(q) &&
        !c.title.toLowerCase().includes(q)
      ) {
        return false;
      }
    }
    if (filters.minRating > 0) {
      const avg = averageRating(c.id);
      if (avg === null || avg < filters.minRating) return false;
    }
    return true;
  });

  return (
    <section>
      <div className="page-head">
        <h2>Browse courses</h2>
        <p className="muted">
          Read peer reviews. Add courses you're considering. Remove ones you've
          changed your mind about. The hypothesis: that's the behaviour shift
          worth measuring.
        </p>
      </div>
      <Filters
        faculties={faculties}
        semesters={semesters}
        value={filters}
        onChange={setFilters}
      />
      {filtered.length === 0 ? (
        <p className="empty">No courses match the current filters.</p>
      ) : (
        <div className="course-grid">
          {filtered.map((c) => (
            <CourseCard key={c.id} course={c} onOpen={onOpen} />
          ))}
        </div>
      )}
    </section>
  );
}
