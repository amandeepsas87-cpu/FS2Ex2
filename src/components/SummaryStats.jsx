import { memo } from "react";
import { useAppSelector } from "../app/hooks";
import { selectDashboardSummary } from "../features/posts/postsSelectors";

// React.memo + a memoized selector: this component only re-renders when the
// derived summary object actually changes value, not on every store update.
function SummaryStats() {
  const summary = useAppSelector(selectDashboardSummary);

  const cards = [
    { label: "Total posts", value: summary.total },
    { label: "Published", value: summary.published },
    { label: "Scheduled", value: summary.scheduled },
    { label: "Drafts", value: summary.draft },
  ];

  return (
    <section className="stats-grid">
      {cards.map((card) => (
        <div className="stat-card" key={card.label}>
          <span className="stat-value">{card.value}</span>
          <span className="stat-label">{card.label}</span>
        </div>
      ))}
    </section>
  );
}

export default memo(SummaryStats);
