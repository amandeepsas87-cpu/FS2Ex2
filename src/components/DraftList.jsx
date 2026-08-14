import { memo } from "react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { draftsSelectors, draftDiscarded } from "../features/drafts/draftsSlice";

function DraftList() {
  const dispatch = useAppDispatch();
  const drafts = useAppSelector(draftsSelectors.selectAll);

  if (drafts.length === 0) {
    return <p className="empty-state">No saved drafts.</p>;
  }

  return (
    <ul className="draft-list">
      {drafts.map((draft) => (
        <li key={draft.id} className="draft-item">
          <div>
            <strong>{draft.title || "Untitled draft"}</strong>
            <p>{draft.body}</p>
          </div>
          <button className="danger" onClick={() => dispatch(draftDiscarded(draft.id))}>
            Discard
          </button>
        </li>
      ))}
    </ul>
  );
}

export default memo(DraftList);
