// Simulated backend. In a real app these functions would be `fetch()` calls
// to a REST/GraphQL API. Keeping them here means the Redux thunks below never
// need to change when a real API is wired in later.

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const PLATFORMS = [
  { id: "twitter", name: "Twitter / X", charLimit: 280, color: "#1d9bf0" },
  { id: "linkedin", name: "LinkedIn", charLimit: 3000, color: "#0a66c2" },
  { id: "instagram", name: "Instagram", charLimit: 2200, color: "#d6249f" },
  { id: "mastodon", name: "Mastodon", charLimit: 500, color: "#6364ff" },
];

const POSTS = [
  {
    id: "post-1",
    platformId: "twitter",
    title: "Launch day",
    body: "We just shipped normalized Redux state for the dashboard 🎉",
    status: "published",
    createdAt: "2026-08-01T09:00:00.000Z",
  },
  {
    id: "post-2",
    platformId: "linkedin",
    title: "Behind the scenes",
    body: "Here is how our team designed a scalable state architecture with Redux Toolkit.",
    status: "scheduled",
    createdAt: "2026-08-05T12:30:00.000Z",
  },
  {
    id: "post-3",
    platformId: "instagram",
    title: "Team photo",
    body: "Sprint review, wrapped. On to experiment 1.2.2!",
    status: "draft",
    createdAt: "2026-08-08T15:45:00.000Z",
  },
  {
    id: "post-4",
    platformId: "twitter",
    title: "Selector tip",
    body: "Reselect memoizes derived state so components re-render only when it actually changes.",
    status: "published",
    createdAt: "2026-08-10T08:15:00.000Z",
  },
  {
    id: "post-5",
    platformId: "mastodon",
    title: "Open source note",
    body: "Normalizing posts and platforms keeps our reducers O(1) for lookups and updates.",
    status: "scheduled",
    createdAt: "2026-08-11T18:00:00.000Z",
  },
];

export async function fetchPlatformsApi() {
  await delay(500);
  return PLATFORMS;
}

export async function fetchPostsApi() {
  await delay(700);
  return POSTS;
}

export async function createPostApi(post) {
  await delay(400);
  return {
    ...post,
    id: `post-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
}
