import { configureStore } from "@reduxjs/toolkit";
import nhanVienReducer from "./reducers/nhanVienReducer.jsx";

export const store = configureStore({
  reducer: {
    nhanVienReducer,
  },
});
