import { memo } from "react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { postRemoved, postStatusChanged } from "../features/posts/postsSlice";
import { platformsSelectors } from "../features/platforms/platformsSlice";

const STATUS_ORDER = ["draft", "scheduled", "published"];

function PostItem({ post }) {
  const dispatch = useAppDispatch();
  // Normalized lookup: O(1) access into the platforms entity table by id,
  // instead of scanning an array every render.
  const platform = useAppSelector((state) =>
    platformsSelectors.selectById(state, post.platformId)
  );

  const cycleStatus = () => {
    const nextIndex = (STATUS_ORDER.indexOf(post.status) + 1) % STATUS_ORDER.length;
    dispatch(postStatusChanged(post.id, STATUS_ORDER[nextIndex]));
  };

  return (
    <article className="post-card">
      <header className="post-card-header">
        <span className="post-platform" style={{ "--chip-color": platform?.color }}>
          {platform?.name ?? "Unknown platform"}
        </span>
        <span className={`post-status post-status-${post.status}`}>{post.status}</span>
      </header>
      <h3 className="post-title">{post.title}</h3>
      <p className="post-body">{post.body}</p>
      <footer className="post-card-footer">
        <time dateTime={post.createdAt}>
          {new Date(post.createdAt).toLocaleDateString()}
        </time>
        <div className="post-actions">
          <button onClick={cycleStatus}>Advance status</button>
          <button className="danger" onClick={() => dispatch(postRemoved(post.id))}>
            Delete
          </button>
        </div>
      </footer>
    </article>
  );
}

// Custom comparator: only re-render this card when THIS post object changes
// reference (i.e. its own data changed), ignoring re-renders triggered by
// unrelated posts being added/removed elsewhere in the list.
function areEqual(prevProps, nextProps) {
  return prevProps.post === nextProps.post;
}

export default memo(PostItem, areEqual);
