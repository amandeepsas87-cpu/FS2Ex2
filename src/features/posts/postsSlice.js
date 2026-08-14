import { createAsyncThunk, createEntityAdapter, createSlice } from "@reduxjs/toolkit";
import { createPostApi, fetchPostsApi } from "../../api/mockApi";

const postsAdapter = createEntityAdapter({
  // Keep the newest post first by default.
  sortComparer: (a, b) => b.createdAt.localeCompare(a.createdAt),
});

export const fetchPosts = createAsyncThunk("posts/fetchPosts", async () => {
  const posts = await fetchPostsApi();
  return posts;
});

export const createPost = createAsyncThunk("posts/createPost", async (newPost) => {
  const post = await createPostApi(newPost);
  return post;
});

const postsSlice = createSlice({
  name: "posts",
  initialState: postsAdapter.getInitialState({
    status: "idle",
    error: null,
  }),
  reducers: {
    postUpdated: postsAdapter.updateOne,
    postRemoved: postsAdapter.removeOne,
    postStatusChanged: {
      reducer(state, action) {
        const { id, status } = action.payload;
        postsAdapter.updateOne(state, { id, changes: { status } });
      },
      prepare(id, status) {
        return { payload: { id, status } };
      },
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.status = "succeeded";
        postsAdapter.setAll(state, action.payload);
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(createPost.fulfilled, (state, action) => {
        postsAdapter.addOne(state, action.payload);
      });
  },
});

export const { postUpdated, postRemoved, postStatusChanged } = postsSlice.actions;

export const postsSelectors = postsAdapter.getSelectors((state) => state.posts);

export default postsSlice.reducer;
