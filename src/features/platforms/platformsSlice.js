import { createAsyncThunk, createEntityAdapter, createSlice } from "@reduxjs/toolkit";
import { fetchPlatformsApi } from "../../api/mockApi";

// createEntityAdapter gives us a normalized shape automatically:
//   { ids: [...], entities: { [id]: platform } }
// instead of a flat array, so lookups/updates are O(1) instead of O(n).
const platformsAdapter = createEntityAdapter();

export const fetchPlatforms = createAsyncThunk(
  "platforms/fetchPlatforms",
  async () => {
    const platforms = await fetchPlatformsApi();
    return platforms;
  }
);

const platformsSlice = createSlice({
  name: "platforms",
  initialState: platformsAdapter.getInitialState({
    status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
  }),
  reducers: {
    platformAdded: platformsAdapter.addOne,
    platformUpdated: platformsAdapter.updateOne,
    platformRemoved: platformsAdapter.removeOne,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPlatforms.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchPlatforms.fulfilled, (state, action) => {
        state.status = "succeeded";
        platformsAdapter.setAll(state, action.payload);
      })
      .addCase(fetchPlatforms.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  },
});

export const { platformAdded, platformUpdated, platformRemoved } = platformsSlice.actions;

// Adapter-generated selectors, scoped to state.platforms
export const platformsSelectors = platformsAdapter.getSelectors((state) => state.platforms);

export default platformsSlice.reducer;
