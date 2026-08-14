import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "./app/hooks";
import { fetchPlatforms } from "./features/platforms/platformsSlice";
import { fetchPosts } from "./features/posts/postsSlice";
import SummaryStats from "./components/SummaryStats";
import PlatformFilter from "./components/PlatformFilter";
import PostList from "./components/PostList";
import AddPostForm from "./components/AddPostForm";
import DraftList from "./components/DraftList";

export default function App() {
  const dispatch = useAppDispatch();
  const [activePlatform, setActivePlatform] = useState("all");

  const platformsStatus = useAppSelector((state) => state.platforms.status);
  const postsStatus = useAppSelector((state) => state.posts.status);

  useEffect(() => {
    if (platformsStatus === "idle") dispatch(fetchPlatforms());
    if (postsStatus === "idle") dispatch(fetchPosts());
  }, [dispatch, platformsStatus, postsStatus]);

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">Redux Toolkit · Experiment 1.2</p>
          <h1>Social Post Dashboard</h1>
        </div>
      </header>

      <SummaryStats />

      <main className="app-main">
        <section className="panel panel-primary">
          <PlatformFilter activePlatform={activePlatform} onChange={setActivePlatform} />
          <PostList platformFilter={activePlatform} />
        </section>

        <aside className="panel panel-side">
          <AddPostForm />
          <div className="drafts-section">
            <h2>Drafts</h2>
            <DraftList />
          </div>
        </aside>
      </main>
    </div>
  );
}
