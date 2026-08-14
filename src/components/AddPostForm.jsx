import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { createPost } from "../features/posts/postsSlice";
import { platformsSelectors } from "../features/platforms/platformsSlice";
import { draftSaved } from "../features/drafts/draftsSlice";

const initialForm = { platformId: "", title: "", body: "" };

export default function AddPostForm() {
  const dispatch = useAppDispatch();
  const platforms = useAppSelector(platformsSelectors.selectAll);
  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);

  const isValid = form.platformId && form.title.trim() && form.body.trim();

  const handleChange = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handlePublish = async (e) => {
    e.preventDefault();
    if (!isValid) return;
    setSubmitting(true);
    // createPost is an async thunk -> dispatches pending/fulfilled/rejected
    // automatically. unwrap() lets us await the resolved value or catch errors.
    await dispatch(createPost({ ...form, status: "scheduled" })).unwrap();
    setSubmitting(false);
    setForm(initialForm);
  };

  const handleSaveDraft = () => {
    if (!form.title.trim() && !form.body.trim()) return;
    dispatch(draftSaved(form));
    setForm(initialForm);
  };

  return (
    <form className="post-form" onSubmit={handlePublish}>
      <h2>New post</h2>
      <label>
        Platform
        <select value={form.platformId} onChange={handleChange("platformId")} required>
          <option value="" disabled>
            Select a platform
          </option>
          {platforms.map((platform) => (
            <option key={platform.id} value={platform.id}>
              {platform.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        Title
        <input
          type="text"
          value={form.title}
          onChange={handleChange("title")}
          placeholder="Give it a short title"
        />
      </label>
      <label>
        Body
        <textarea
          value={form.body}
          onChange={handleChange("body")}
          rows={4}
          placeholder="What do you want to say?"
        />
      </label>
      <div className="post-form-actions">
        <button type="button" onClick={handleSaveDraft}>
          Save as draft
        </button>
        <button type="submit" className="primary" disabled={!isValid || submitting}>
          {submitting ? "Publishing…" : "Schedule post"}
        </button>
      </div>
    </form>
  );
}
