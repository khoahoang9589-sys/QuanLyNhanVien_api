import { createSlice } from "@reduxjs/toolkit";
import { nhanVienService } from "../../services/nhanVienService";
import { getApiErrorMessage } from "../../utils/nhanVienHelper";

const initialState = {
  arrNhanVien: [],
  nhanVienDetail: null,
  isLoading: false,
  isDetailLoading: false,
  error: null,
  detailError: null,
};

const nhanVienReducer = createSlice({
  name: "nhanVienReducer",
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    setArrNhanVienRedux: (state, action) => {
      state.arrNhanVien = action.payload;
    },
    setDetailLoading: (state, action) => {
      state.isDetailLoading = action.payload;
    },
    setDetailError: (state, action) => {
      state.detailError = action.payload;
    },
    setNhanVienDetailRedux: (state, action) => {
      state.nhanVienDetail = action.payload;
    },
  },
});

export const {
  setLoading,
  setError,
  setArrNhanVienRedux,
  setDetailLoading,
  setDetailError,
  setNhanVienDetailRedux,
} = nhanVienReducer.actions;

export default nhanVienReducer.reducer;

export const getAllNhanVienThunk = () => {
  return async (dispatch) => {
    dispatch(setLoading(true));
    dispatch(setError(null));
    try {
      const res = await nhanVienService.layDanhSachNhanVien();
      const data = Array.isArray(res.data) ? res.data : res.data?.content || [];
      dispatch(setArrNhanVienRedux(data));
    } catch (error) {
      dispatch(
        setError(getApiErrorMessage(error, "Không thể tải danh sách nhân viên.")),
      );
    } finally {
      dispatch(setLoading(false));
    }
  };
};

export const getNhanVienDetailThunk = (maNhanVien) => {
  return async (dispatch) => {
    dispatch(setDetailLoading(true));
    dispatch(setDetailError(null));
    try {
      const res = await nhanVienService.layThongTinNhanVien(maNhanVien);
      const detail = res.data?.content ?? res.data ?? null;
      dispatch(setNhanVienDetailRedux(detail));
    } catch (error) {
      dispatch(setNhanVienDetailRedux(null));
      dispatch(
        setDetailError(
          getApiErrorMessage(error, "Không tìm thấy thông tin nhân viên."),
        ),
      );
    } finally {
      dispatch(setDetailLoading(false));
    }
  };
};
