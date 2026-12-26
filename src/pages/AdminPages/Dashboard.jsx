import React, { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from "../../components/StatusState";
import { getAllNhanVienThunk } from "../../redux/reducers/nhanVienReducer";
import {
  formatCurrencyVND,
  tinhTongLuong,
} from "../../utils/nhanVienHelper";

const Dashboard = () => {
  const dispatch = useDispatch();
  const { arrNhanVien, isLoading, error } = useSelector(
    (state) => state.nhanVienReducer,
  );

  useEffect(() => {
    dispatch(getAllNhanVienThunk());
  }, [dispatch]);

  const summary = useMemo(() => {
    const total = arrNhanVien.length;
    const totalSalary = arrNhanVien.reduce(
      (sum, nv) => sum + tinhTongLuong(nv.luongCoBan, nv.heSoChucVu),
      0,
    );
    const avgHours =
      total > 0
        ? Math.round(
            arrNhanVien.reduce(
              (sum, nv) => sum + Number(nv.soGioLamTrongThang || 0),
              0,
            ) / total,
          )
        : 0;

    const byRoleMap = arrNhanVien.reduce((acc, nv) => {
      const role = String(nv.chucVu || "Chưa phân loại").trim();
      if (!acc[role]) {
        acc[role] = { role, count: 0, totalSalary: 0 };
      }
      acc[role].count += 1;
      acc[role].totalSalary += tinhTongLuong(nv.luongCoBan, nv.heSoChucVu);
      return acc;
    }, {});

    return {
      total,
      totalSalary,
      avgHours,
      byRole: Object.values(byRoleMap),
    };
  }, [arrNhanVien]);

  return (
    <div className="container-fluid">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-4">
        <h2 className="h3 fw-bold mb-0">Dashboard Nhân Sự</h2>
        <NavLink to="/admin/nhan-vien" className="btn btn-primary btn-sm">
          <i className="fa-solid fa-users me-1" aria-hidden="true" />
          Đi tới Quản lý nhân viên
        </NavLink>
      </div>

      {isLoading && <LoadingState message="Đang tổng hợp dữ liệu nhân sự..." />}

      {!isLoading && error && (
        <ErrorState
          message={error}
          onRetry={() => dispatch(getAllNhanVienThunk())}
        />
      )}

      {!isLoading && !error && arrNhanVien.length === 0 && (
        <EmptyState
          title="Chưa có dữ liệu thống kê"
          description="Thêm nhân viên mới để xem thống kê tổng hợp."
          actionTo="/admin/nhan-vien/them"
        />
      )}

      {!isLoading && !error && arrNhanVien.length > 0 && (
        <>
          <div className="row g-3 mb-4">
            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <div className="small text-secondary">Tổng nhân viên</div>
                  <div className="fs-3 fw-bold text-primary nv-tabular">
                    {summary.total}
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <div className="small text-secondary">Tổng quỹ lương</div>
                  <div className="fs-3 fw-bold text-success nv-tabular">
                    {formatCurrencyVND(summary.totalSalary)}
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <div className="small text-secondary">
                    Giờ làm trung bình / tháng
                  </div>
                  <div className="fs-3 fw-bold text-dark nv-tabular">
                    {summary.avgHours} giờ
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white fw-semibold">
              Phân bổ theo chức vụ
            </div>
            <div className="table-responsive">
              <table className="table align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th scope="col">Chức vụ</th>
                    <th scope="col" className="text-center">
                      Số lượng
                    </th>
                    <th scope="col" className="text-end">
                      Tổng quỹ lương
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {summary.byRole.map((item) => (
                    <tr key={item.role}>
                      <td className="fw-medium">{item.role}</td>
                      <td className="text-center nv-tabular">{item.count}</td>
                      <td className="text-end fw-semibold text-success nv-tabular">
                        {formatCurrencyVND(item.totalSalary)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;
