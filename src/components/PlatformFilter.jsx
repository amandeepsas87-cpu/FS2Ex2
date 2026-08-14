import { memo } from "react";
import { useAppSelector } from "../app/hooks";
import { selectPlatformStats } from "../features/posts/postsSelectors";

function PlatformFilter({ activePlatform, onChange }) {
  const platformStats = useAppSelector(selectPlatformStats);

  return (
    <nav className="platform-filter" aria-label="Filter posts by platform">
      <button
        className={activePlatform === "all" ? "chip chip-active" : "chip"}
        onClick={() => onChange("all")}
      >
        All
      </button>
      {platformStats.map((platform) => (
        <button
          key={platform.id}
          className={activePlatform === platform.id ? "chip chip-active" : "chip"}
          style={{ "--chip-color": platform.color }}
          onClick={() => onChange(platform.id)}
        >
          {platform.name}
          <span className="chip-count">{platform.postCount}</span>
        </button>
      ))}
    </nav>
  );
}

export default memo(PlatformFilter);
