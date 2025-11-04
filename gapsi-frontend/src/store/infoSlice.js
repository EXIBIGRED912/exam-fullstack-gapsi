import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../api/client";
export const fetchInfo = createAsyncThunk("info/fetch", async () => (await api.get("/api/info")).data);
const slice = createSlice({
  name: "info",
  initialState: { mensaje: "", version: "", status: "idle" },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchInfo.pending, (s)=>{s.status="loading";})
     .addCase(fetchInfo.fulfilled,(s,a)=>{s.status="succeeded"; s.mensaje=a.payload.mensaje; s.version=a.payload.version;})
     .addCase(fetchInfo.rejected,(s)=>{s.status="failed";});
  }
});
export default slice.reducer;
