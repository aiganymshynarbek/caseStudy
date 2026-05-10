import { useState } from "react";
import { CourseListPage } from "./pages/CourseListPage";
import { CourseDetailPage } from "./pages/CourseDetailPage";
import { MyPlanPanel } from "./components/MyPlanPanel";
import { usePlan } from "./state/PlanContext";

type Route = { name: "list" } | { name: "detail"; courseId: string };

export function App() {
  const [route, setRoute] = useState<Route>({ name: "list" });
  const { plan } = usePlan();

  return (
    <div className="app">
      <header className="app-header">
        <div className="brand">
          <span className="brand-mark">Uni</span>Enroll
          <span className="brand-tag">— peer reviews MVP</span>
        </div>
        <div className="plan-counter" aria-live="polite">
          My plan: <strong>{plan.length}</strong> course{plan.length === 1 ? "" : "s"}
        </div>
      </header>

      <div className="app-body">
        <main className="main">
          {route.name === "list" ? (
            <CourseListPage onOpen={(id) => setRoute({ name: "detail", courseId: id })} />
          ) : (
            <CourseDetailPage
              courseId={route.courseId}
              onBack={() => setRoute({ name: "list" })}
            />
          )}
        </main>

        <aside className="sidebar">
          <MyPlanPanel onOpen={(id) => setRoute({ name: "detail", courseId: id })} />
        </aside>
      </div>

      <footer className="app-footer">
        Prototype for SDC Study Assignment 4 — UniEnroll · Mock data, no backend, no tracking.
      </footer>
    </div>
  );
}
