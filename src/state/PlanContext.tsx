import { createContext, useContext, useMemo, useState, ReactNode } from "react";
import coursesData from "../data/courses.json";
import reviewsData from "../data/reviews.json";

export type Course = {
  id: string;
  code: string;
  title: string;
  faculty: string;
  semester: number;
  credits: number;
  description: string;
};

export type Review = {
  id: string;
  courseId: string;
  rating: number;
  year: string;
  text: string;
  date: string;
};

type PlanContextValue = {
  courses: Course[];
  reviews: Review[];
  plan: string[];
  addToPlan: (courseId: string) => void;
  removeFromPlan: (courseId: string) => void;
  isInPlan: (courseId: string) => boolean;
  addReview: (review: Omit<Review, "id" | "date">) => void;
  averageRating: (courseId: string) => number | null;
  reviewCount: (courseId: string) => number;
  reviewsFor: (courseId: string) => Review[];
};

const PlanContext = createContext<PlanContextValue | null>(null);

export function PlanProvider({ children }: { children: ReactNode }) {
  const [reviews, setReviews] = useState<Review[]>(reviewsData as Review[]);
  const [plan, setPlan] = useState<string[]>([]);

  const courses = coursesData as Course[];

  const value = useMemo<PlanContextValue>(() => {
    const reviewsByCourse = new Map<string, Review[]>();
    for (const r of reviews) {
      const list = reviewsByCourse.get(r.courseId) ?? [];
      list.push(r);
      reviewsByCourse.set(r.courseId, list);
    }

    return {
      courses,
      reviews,
      plan,
      addToPlan: (id) =>
        setPlan((p) => (p.includes(id) ? p : [...p, id])),
      removeFromPlan: (id) =>
        setPlan((p) => p.filter((x) => x !== id)),
      isInPlan: (id) => plan.includes(id),
      addReview: (r) => {
        const newReview: Review = {
          ...r,
          id: `r${Date.now()}`,
          date: new Date().toISOString().slice(0, 10),
        };
        setReviews((rs) => [newReview, ...rs]);
      },
      averageRating: (courseId) => {
        const list = reviewsByCourse.get(courseId) ?? [];
        if (list.length === 0) return null;
        const sum = list.reduce((s, r) => s + r.rating, 0);
        return sum / list.length;
      },
      reviewCount: (courseId) => (reviewsByCourse.get(courseId) ?? []).length,
      reviewsFor: (courseId) =>
        (reviewsByCourse.get(courseId) ?? [])
          .slice()
          .sort((a, b) => b.date.localeCompare(a.date)),
    };
  }, [courses, reviews, plan]);

  return <PlanContext.Provider value={value}>{children}</PlanContext.Provider>;
}

export function usePlan() {
  const ctx = useContext(PlanContext);
  if (!ctx) throw new Error("usePlan must be used inside PlanProvider");
  return ctx;
}
