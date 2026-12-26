export const CHUC_VU_OPTIONS = [
  { label: "Giám đốc", value: "Giám đốc", heSo: 3 },
  { label: "Trưởng phòng", value: "Trưởng phòng", heSo: 2 },
  { label: "Nhân viên", value: "Nhân viên", heSo: 1 },
];

export const getHeSoByChucVu = (chucVu) => {
  const normalized = String(chucVu || "").trim().toLowerCase();
  if (normalized === "giám đốc" || normalized === "sếp") return 3;
  if (normalized === "trưởng phòng") return 2;
  if (normalized === "nhân viên") return 1;
  return 1;
};

export const tinhTongLuong = (luongCoBan, heSoChucVu) => {
  const luong = Number(luongCoBan) || 0;
  const heSo = Number(heSoChucVu) || 1;
  return luong * heSo;
};

export const xepLoaiNhanVien = (soGioLamTrongThang) => {
  const gio = Number(soGioLamTrongThang) || 0;
  if (gio >= 192) {
    return { label: "Xuất sắc", badgeClass: "bg-success text-white" };
  }
  if (gio >= 176) {
    return { label: "Giỏi", badgeClass: "bg-primary text-white" };
  }
  if (gio >= 160) {
    return { label: "Khá", badgeClass: "bg-info text-dark" };
  }
  return { label: "Trung bình", badgeClass: "bg-warning text-dark" };
};

export const formatCurrencyVND = (amount) => {
  const value = Number(amount) || 0;
  return `${new Intl.NumberFormat("vi-VN").format(value)} VNĐ`;
};

export const getApiErrorMessage = (error, fallbackMessage) => {
  const data = error?.response?.data;
  if (typeof data === "string" && data.trim()) return data;
  if (data?.message) return data.message;
  if (data?.content && typeof data.content === "string") return data.content;
  return error?.message || fallbackMessage;
};
