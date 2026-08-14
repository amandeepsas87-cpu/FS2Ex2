import { createEntityAdapter, createSlice, nanoid } from "@reduxjs/toolkit";

const draftsAdapter = createEntityAdapter({
  sortComparer: (a, b) => b.updatedAt.localeCompare(a.updatedAt),
});

const draftsSlice = createSlice({
  name: "drafts",
  initialState: draftsAdapter.getInitialState(),
  reducers: {
    draftSaved: {
      reducer(state, action) {
        draftsAdapter.upsertOne(state, action.payload);
      },
      prepare({ id, platformId, title, body }) {
        const now = new Date().toISOString();
        return {
          payload: {
            id: id ?? nanoid(),
            platformId,
            title,
            body,
            updatedAt: now,
          },
        };
      },
    },
    draftDiscarded: draftsAdapter.removeOne,
  },
});

export const { draftSaved, draftDiscarded } = draftsSlice.actions;

export const draftsSelectors = draftsAdapter.getSelectors((state) => state.drafts);

export default draftsSlice.reducer;
