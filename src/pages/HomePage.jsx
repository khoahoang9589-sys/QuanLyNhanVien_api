import React, { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import { ErrorState, LoadingState } from "../components/StatusState";
import { getAllNhanVienThunk } from "../redux/reducers/nhanVienReducer";
import {
  formatCurrencyVND,
  tinhTongLuong,
  xepLoaiNhanVien,
} from "../utils/nhanVienHelper";

const HomePage = () => {
  const dispatch = useDispatch();
  const { arrNhanVien, isLoading, error } = useSelector(
    (state) => state.nhanVienReducer,
  );

  useEffect(() => {
    dispatch(getAllNhanVienThunk());
  }, [dispatch]);

  const stats = useMemo(() => {
    const tongNhanVien = arrNhanVien.length;
    const tongQuyLuong = arrNhanVien.reduce(
      (sum, nv) => sum + tinhTongLuong(nv.luongCoBan, nv.heSoChucVu),
      0,
    );
    const soXuatSac = arrNhanVien.filter(
      (nv) => xepLoaiNhanVien(nv.soGioLamTrongThang).label === "Xuất sắc",
    ).length;

    return { tongNhanVien, tongQuyLuong, soXuatSac };
  }, [arrNhanVien]);

  return (
    <div className="container">
      <div className="p-4 p-md-5 mb-4 rounded-4 bg-white border shadow-sm">
        <div className="row align-items-center g-4">
          <div className="col-lg-8">
            <span className="badge bg-primary-subtle text-primary mb-2">
              ReactJS BC97 · QuanLyNhanVienApi
            </span>
            <h1 className="h2 fw-bold mb-2">Hệ thống Quản lý Nhân viên</h1>
            <p className="text-secondary mb-3">
              Ứng dụng React Functional Component kết hợp React Router, Redux Toolkit,
              Axios Interceptor và Formik + Yup kết nối trực tiếp Swagger Cybersoft.
            </p>
            <div className="d-flex flex-wrap gap-2">
              <NavLink to="/nhan-vien" className="btn btn-primary">
                <i className="fa-solid fa-table-list me-2" aria-hidden="true" />
                Xem danh sách nhân viên
              </NavLink>
              <NavLink to="/nhan-vien/them" className="btn btn-success">
                <i className="fa-solid fa-user-plus me-2" aria-hidden="true" />
                Thêm nhân viên mới
              </NavLink>
              <NavLink to="/admin/dashboard" className="btn btn-outline-dark">
                <i className="fa-solid fa-gauge-high me-2" aria-hidden="true" />
                Mở trang Admin
              </NavLink>
            </div>
          </div>
          <div className="col-lg-4 text-lg-end">
            <div className="p-3 rounded-3 bg-light border text-start">
              <div className="small text-secondary mb-1">Endpoints đã tích hợp</div>
              <ul className="list-unstyled small mb-0 font-monospace">
                <li>GET /LayDanhSachNhanVien</li>
                <li>GET /LayThongTinNhanVien</li>
                <li>POST /ThemNhanVien</li>
                <li>PUT /CapNhatThongTinNhanVien</li>
                <li>DELETE /XoaNhanVien</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {isLoading && <LoadingState message="Đang tải thống kê nhân sự..." />}

      {!isLoading && error && (
        <ErrorState
          message={error}
          onRetry={() => dispatch(getAllNhanVienThunk())}
        />
      )}

      {!isLoading && !error && (
        <div className="row g-3">
          <div className="col-md-4">
            <div className="card border-0 shadow-sm h-100 nv-card-hover">
              <div className="card-body">
                <div className="text-secondary small mb-1">Tổng số nhân viên</div>
                <div className="fs-3 fw-bold text-primary nv-tabular">
                  {stats.tongNhanVien}
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card border-0 shadow-sm h-100 nv-card-hover">
              <div className="card-body">
                <div className="text-secondary small mb-1">Tổng quỹ lương tháng</div>
                <div className="fs-3 fw-bold text-success nv-tabular">
                  {formatCurrencyVND(stats.tongQuyLuong)}
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card border-0 shadow-sm h-100 nv-card-hover">
              <div className="card-body">
                <div className="text-secondary small mb-1">Nhân viên Xuất sắc</div>
                <div className="fs-3 fw-bold text-warning-emphasis nv-tabular">
                  {stats.soXuatSac}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HomePage;
