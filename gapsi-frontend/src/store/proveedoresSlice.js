import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../api/client";

export const fetchPage = createAsyncThunk("proveedores/fetchPage",
  async ({ page=0, size=10 }) => (await api.get(`/api/proveedores?page=${page}&size=${size}`)).data);

export const createProveedor = createAsyncThunk("proveedores/create",
  async (body, { rejectWithValue }) => {
    try { return (await api.post("/api/proveedores", body)).data; }
    catch (e) { return rejectWithValue(e.response?.data?.message || "Duplicado o error"); }
  });

export const deleteProveedor = createAsyncThunk("proveedores/delete",
  async (id) => { await api.delete(`/api/proveedores/${id}`); return id; });

const slice = createSlice({
  name: "proveedores",
  initialState: { items: [], total: 0, page: 0, size: 10, status: "idle", error: null },
  reducers: { setPageSize:(s,a)=>{s.size=a.payload;} },
  extraReducers: (b) => {
    b.addCase(fetchPage.pending,(s)=>{s.status="loading";})
     .addCase(fetchPage.fulfilled,(s,a)=>{s.status="succeeded"; s.items=a.payload.content; s.total=a.payload.totalElements; s.page=a.payload.number;})
     .addCase(fetchPage.rejected,(s)=>{s.status="failed";})
     .addCase(createProveedor.fulfilled,(s,a)=>{s.items.unshift(a.payload); s.total+=1; s.error=null;})
     .addCase(createProveedor.rejected,(s,a)=>{s.error=a.payload;})
     .addCase(deleteProveedor.fulfilled,(s,a)=>{s.items=s.items.filter(p=>p.id!==a.payload); s.total-=1;});
  }
});
export const { setPageSize } = slice.actions;
export default slice.reducer;
