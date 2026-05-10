import { Review } from "../state/PlanContext";

export function ReviewItem({ review }: { review: Review }) {
  return (
    <li className="review-item">
      <header className="review-head">
        <span className="stars">{"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}</span>
        <span className="muted">
          {review.year} · {review.date}
        </span>
      </header>
      <p className="review-text">{review.text}</p>
    </li>
  );
}
