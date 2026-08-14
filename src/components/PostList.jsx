import { memo, useMemo } from "react";
import { useAppSelector } from "../app/hooks";
import { makeSelectPostsByPlatform } from "../features/posts/postsSelectors";
import PostItem from "./PostItem";

function PostList({ platformFilter }) {
  // useMemo ensures the memoized selector instance itself is created once
  // per mounted <PostList>, not recreated (and its cache thrown away) on
  // every render.
  const selectPostsByPlatform = useMemo(() => makeSelectPostsByPlatform(), []);

  const posts = useAppSelector((state) => selectPostsByPlatform(state, platformFilter));
  const status = useAppSelector((state) => state.posts.status);

  if (status === "loading") {
    return <p className="empty-state">Loading posts…</p>;
  }

  if (posts.length === 0) {
    return <p className="empty-state">No posts for this platform yet.</p>;
  }

  return (
    <div className="post-list">
      {posts.map((post) => (
        <PostItem key={post.id} post={post} />
      ))}
    </div>
  );
}

export default memo(PostList);
