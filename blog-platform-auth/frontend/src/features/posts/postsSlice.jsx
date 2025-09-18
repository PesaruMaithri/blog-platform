import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchPosts = createAsyncThunk("posts/fetch", async () => {
  const res = await axios.get("http://localhost:5000/api/posts");
  return res.data;
});

export const fetchMyPosts = createAsyncThunk("posts/my", async (_, { getState }) => {
  const token = getState().auth.user?.token;
  const res = await axios.get("http://localhost:5000/api/posts/my", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
});

export const createPost = createAsyncThunk("posts/create", async (data, { getState }) => {
  const token = getState().auth.user?.token;
  const res = await axios.post("http://localhost:5000/api/posts", data, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
});

const postSlice = createSlice({
  name: "posts",
  initialState: { all: [], my: [], loading: false },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.fulfilled, (state, action) => { state.all = action.payload; })
      .addCase(fetchMyPosts.fulfilled, (state, action) => { state.my = action.payload; })
      .addCase(createPost.fulfilled, (state, action) => {
        state.my.push(action.payload);
        state.all.push(action.payload);
      });
  },
});

export default postSlice.reducer;
