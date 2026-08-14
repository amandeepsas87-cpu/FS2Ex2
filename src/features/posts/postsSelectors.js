import { createSelector } from "@reduxjs/toolkit";
import { postsSelectors } from "./postsSlice";
import { platformsSelectors } from "../platforms/platformsSlice";

// --- Base (unmemoized) selectors -------------------------------------------
export const selectAllPosts = postsSelectors.selectAll;
export const selectAllPlatforms = platformsSelectors.selectAll;

// A tiny selector factory for "current platform filter" - kept in local
// component state and passed in, so it isn't part of the Redux tree.

// --- Derived / memoized selectors -------------------------------------------
// createSelector caches its result. It only recomputes when selectAllPosts
// or selectAllPlatforms actually return a NEW reference (i.e. the posts or
// platforms slice changed). If an unrelated slice (like `drafts`) updates,
// components subscribed only to these selectors will not recompute or
// re-render, which is the whole point of experiment 1.2.2.

// Posts grouped by platform id: { twitter: [...], linkedin: [...] }
export const selectPostsGroupedByPlatform = createSelector(
  [selectAllPosts],
  (posts) => {
    return posts.reduce((groups, post) => {
      (groups[post.platformId] ??= []).push(post);
      return groups;
    }, {});
  }
);

// Post count per platform, joined with platform metadata - a good example
// of "derived state" combining two normalized slices without duplicating data.
export const selectPlatformStats = createSelector(
  [selectAllPlatforms, selectPostsGroupedByPlatform],
  (platforms, grouped) =>
    platforms.map((platform) => ({
      ...platform,
      postCount: grouped[platform.id]?.length ?? 0,
      publishedCount:
        grouped[platform.id]?.filter((p) => p.status === "published").length ?? 0,
    }))
);

// Selector factory: returns a NEW memoized selector per platform filter value
// so each <PostList platform="..."> instance gets its own cache instead of
// fighting over one shared cache entry.
export const makeSelectPostsByPlatform = () =>
  createSelector(
    [selectAllPosts, (state, platformId) => platformId],
    (posts, platformId) =>
      platformId === "all" ? posts : posts.filter((p) => p.platformId === platformId)
  );

// Overall dashboard summary - demonstrates composing multiple memoized
// selectors together.
export const selectDashboardSummary = createSelector(
  [selectAllPosts],
  (posts) => ({
    total: posts.length,
    published: posts.filter((p) => p.status === "published").length,
    scheduled: posts.filter((p) => p.status === "scheduled").length,
    draft: posts.filter((p) => p.status === "draft").length,
  })
);
