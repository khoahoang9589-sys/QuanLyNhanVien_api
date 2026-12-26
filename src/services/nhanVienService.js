import http from "../middlewares/interceptors";

const API_PREFIX = "/api/QuanLyNhanVienApi";

export const nhanVienService = {
  layDanhSachNhanVien: () => http.get(`${API_PREFIX}/LayDanhSachNhanVien`),

  layThongTinNhanVien: (maNhanVien) =>
    http.get(`${API_PREFIX}/LayThongTinNhanVien`, {
      params: { maNhanVien },
    }),

  themNhanVien: (nhanVien) =>
    http.post(`${API_PREFIX}/ThemNhanVien`, nhanVien),

  capNhatThongTinNhanVien: (maNhanVien, nhanVien) =>
    http.put(`${API_PREFIX}/CapNhatThongTinNhanVien`, nhanVien, {
      params: { maNhanVien },
    }),

  // Theo Swagger Cybersoft, query param của endpoint XoaNhanVien có tên là maSinhVien
  xoaNhanVien: (maNhanVien) =>
    http.delete(`${API_PREFIX}/XoaNhanVien`, {
      params: { maSinhVien: maNhanVien },
    }),
};
