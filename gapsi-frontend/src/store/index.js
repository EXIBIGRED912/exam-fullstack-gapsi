import { configureStore } from "@reduxjs/toolkit";
import info from "./infoSlice";
import proveedores from "./proveedoresSlice";
export const store = configureStore({ reducer: { info, proveedores } });
