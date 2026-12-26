import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, useLocation } from "react-router-dom";
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from "../components/StatusState";
import { getAllNhanVienThunk } from "../redux/reducers/nhanVienReducer";
import { nhanVienService } from "../services/nhanVienService";
import {
  formatCurrencyVND,
  getApiErrorMessage,
  tinhTongLuong,
  xepLoaiNhanVien,
} from "../utils/nhanVienHelper";

const NhanVienManagement = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");
  const basePath = isAdminRoute ? "/admin/nhan-vien" : "/nhan-vien";

  const { arrNhanVien, isLoading, error } = useSelector(
    (state) => state.nhanVienReducer,
  );

  const [searchKeyword, setSearchKeyword] = useState("");
  const [chucVuFilter, setChucVuFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState("default");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    dispatch(getAllNhanVienThunk());
  }, [dispatch]);

  const chucVuOptions = useMemo(() => {
    const unique = new Set(
      arrNhanVien
        .map((nv) => String(nv.chucVu || "").trim())
        .filter(Boolean),
    );
    return Array.from(unique);
  }, [arrNhanVien]);

  const filteredNhanVien = useMemo(() => {
    const keyword = searchKeyword.trim().toLowerCase();

    const filtered = arrNhanVien.filter((nv) => {
      const matchKeyword =
        !keyword ||
        String(nv.maNhanVien).toLowerCase().includes(keyword) ||
        String(nv.tenNhanVien || "")
          .toLowerCase()
          .includes(keyword) ||
        xepLoaiNhanVien(nv.soGioLamTrongThang).label
          .toLowerCase()
          .includes(keyword);

      const matchChucVu =
        chucVuFilter === "ALL" ||
        String(nv.chucVu || "").trim() === chucVuFilter;

      return matchKeyword && matchChucVu;
    });

    if (sortBy === "ma-asc") {
      return [...filtered].sort(
        (a, b) => Number(a.maNhanVien) - Number(b.maNhanVien),
      );
    }
    if (sortBy === "ma-desc") {
      return [...filtered].sort(
        (a, b) => Number(b.maNhanVien) - Number(a.maNhanVien),
      );
    }
    if (sortBy === "luong-desc") {
      return [...filtered].sort(
        (a, b) =>
          tinhTongLuong(b.luongCoBan, b.heSoChucVu) -
          tinhTongLuong(a.luongCoBan, a.heSoChucVu),
      );
    }
    if (sortBy === "gio-desc") {
      return [...filtered].sort(
        (a, b) => Number(b.soGioLamTrongThang) - Number(a.soGioLamTrongThang),
      );
    }
    return filtered;
  }, [arrNhanVien, searchKeyword, chucVuFilter, sortBy]);

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    setFeedback(null);
    try {
      await nhanVienService.xoaNhanVien(deleteTarget.maNhanVien);
      setFeedback({
        type: "success",
        text: `Đã xóa nhân viên "${deleteTarget.tenNhanVien}" (Mã: ${deleteTarget.maNhanVien}).`,
      });
      setDeleteTarget(null);
      dispatch(getAllNhanVienThunk());
    } catch (err) {
      setFeedback({
        type: "danger",
        text: getApiErrorMessage(err, "Xóa nhân viên thất bại."),
      });
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="container">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <div>
          <h2 className="h3 fw-bold mb-1">Danh sách nhân viên</h2>
          <p className="text-secondary small mb-0">
            Tổng cộng: <strong>{filteredNhanVien.length}</strong> /{" "}
            {arrNhanVien.length} nhân viên
          </p>
        </div>
        <div className="d-flex gap-2">
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={() => dispatch(getAllNhanVienThunk())}
            disabled={isLoading}
          >
            <i className="fa-solid fa-rotate-right me-1" aria-hidden="true" />
            Làm mới
          </button>
          <NavLink className="btn btn-success" to={`${basePath}/them`}>
            <i className="fa-solid fa-plus me-1" aria-hidden="true" />
            Thêm nhân viên
          </NavLink>
        </div>
      </div>

      {feedback && (
        <div
          className={`alert alert-${feedback.type} alert-dismissible fade show`}
          role="alert"
        >
          {feedback.text}
          <button
            type="button"
            className="btn-close"
            aria-label="Đóng thông báo"
            onClick={() => setFeedback(null)}
          />
        </div>
      )}

      <div className="card border-0 shadow-sm mb-3">
        <div className="card-body">
          <div className="row g-2">
            <div className="col-md-5">
              <label htmlFor="searchNhanVien" className="form-label small text-secondary mb-1">
                Tìm kiếm
              </label>
              <div className="input-group">
                <span className="input-group-text">
                  <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
                </span>
                <input
                  id="searchNhanVien"
                  type="text"
                  className="form-control"
                  placeholder="Nhập mã NV, họ tên hoặc xếp loại..."
                  value={searchKeyword}
                  onChange={(e) => setSearchKeyword(e.target.value)}
                />
              </div>
            </div>

            <div className="col-md-4">
              <label htmlFor="filterChucVu" className="form-label small text-secondary mb-1">
                Lọc theo chức vụ
              </label>
              <select
                id="filterChucVu"
                className="form-select"
                value={chucVuFilter}
                onChange={(e) => setChucVuFilter(e.target.value)}
              >
                <option value="ALL">Tất cả chức vụ</option>
                {chucVuOptions.map((cv) => (
                  <option key={cv} value={cv}>
                    {cv}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-3">
              <label htmlFor="sortNhanVien" className="form-label small text-secondary mb-1">
                Sắp xếp
              </label>
              <select
                id="sortNhanVien"
                className="form-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="default">Mặc định</option>
                <option value="ma-asc">Mã NV tăng dần</option>
                <option value="ma-desc">Mã NV giảm dần</option>
                <option value="luong-desc">Tổng lương cao nhất</option>
                <option value="gio-desc">Giờ làm nhiều nhất</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {isLoading && <LoadingState message="Đang tải danh sách nhân viên..." />}

      {!isLoading && error && (
        <ErrorState
          message={error}
          onRetry={() => dispatch(getAllNhanVienThunk())}
        />
      )}

      {!isLoading && !error && filteredNhanVien.length === 0 && (
        <EmptyState
          title={
            arrNhanVien.length === 0
              ? "Danh sách nhân viên trống"
              : "Không tìm thấy nhân viên phù hợp"
          }
          description={
            arrNhanVien.length === 0
              ? "Hãy thêm nhân viên đầu tiên để bắt đầu quản lý."
              : "Thử thay đổi từ khóa tìm kiếm hoặc bộ lọc chức vụ."
          }
          actionTo={`${basePath}/them`}
        />
      )}

      {!isLoading && !error && filteredNhanVien.length > 0 && (
        <div className="card border-0 shadow-sm">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th scope="col">Mã NV</th>
                  <th scope="col">Tên nhân viên</th>
                  <th scope="col">Chức vụ</th>
                  <th scope="col" className="text-center">
                    Hệ số
                  </th>
                  <th scope="col" className="text-end">
                    Lương cơ bản
                  </th>
                  <th scope="col" className="text-center">
                    Giờ làm
                  </th>
                  <th scope="col" className="text-end">
                    Tổng lương
                  </th>
                  <th scope="col" className="text-center">
                    Xếp loại
                  </th>
                  <th scope="col" className="text-end">
                    Thao tác
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredNhanVien.map((nv) => {
                  const tongLuong = tinhTongLuong(nv.luongCoBan, nv.heSoChucVu);
                  const xepLoai = xepLoaiNhanVien(nv.soGioLamTrongThang);

                  return (
                    <tr key={nv.maNhanVien}>
                      <td className="fw-semibold nv-tabular">{nv.maNhanVien}</td>
                      <td>{nv.tenNhanVien}</td>
                      <td>{nv.chucVu}</td>
                      <td className="text-center nv-tabular">{nv.heSoChucVu}</td>
                      <td className="text-end nv-tabular">
                        {formatCurrencyVND(nv.luongCoBan)}
                      </td>
                      <td className="text-center nv-tabular">
                        {nv.soGioLamTrongThang} giờ
                      </td>
                      <td className="text-end fw-semibold text-success nv-tabular">
                        {formatCurrencyVND(tongLuong)}
                      </td>
                      <td className="text-center">
                        <span className={`badge ${xepLoai.badgeClass}`}>
                          {xepLoai.label}
                        </span>
                      </td>
                      <td className="text-end">
                        <div className="btn-group btn-group-sm" role="group" aria-label="Thao tác nhân viên">
                          <NavLink
                            to={`/nhan-vien/chi-tiet/${nv.maNhanVien}`}
                            className="btn btn-outline-primary"
                            title="Xem chi tiết"
                          >
                            <i className="fa-solid fa-eye" aria-hidden="true" />
                          </NavLink>
                          <NavLink
                            to={`${basePath}/sua/${nv.maNhanVien}`}
                            className="btn btn-outline-warning"
                            title="Chỉnh sửa"
                          >
                            <i className="fa-solid fa-pen-to-square" aria-hidden="true" />
                          </NavLink>
                          <button
                            type="button"
                            className="btn btn-outline-danger"
                            title="Xóa nhân viên"
                            onClick={() => setDeleteTarget(nv)}
                          >
                            <i className="fa-solid fa-trash" aria-hidden="true" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {deleteTarget && (
        <div
          className="modal d-block bg-dark bg-opacity-50"
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-labelledby="deleteModalTitle"
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title" id="deleteModalTitle">
                  Xác nhận xóa nhân viên
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  aria-label="Đóng"
                  disabled={isDeleting}
                  onClick={() => setDeleteTarget(null)}
                />
              </div>
              <div className="modal-body">
                Bạn có chắc chắn muốn xóa nhân viên{" "}
                <strong>{deleteTarget.tenNhanVien}</strong> (Mã:{" "}
                <strong>{deleteTarget.maNhanVien}</strong>)?
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  disabled={isDeleting}
                  onClick={() => setDeleteTarget(null)}
                >
                  Hủy
                </button>
                <button
                  type="button"
                  className="btn btn-danger"
                  disabled={isDeleting}
                  onClick={handleConfirmDelete}
                >
                  {isDeleting ? "Đang xóa..." : "Xóa nhân viên"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NhanVienManagement;
