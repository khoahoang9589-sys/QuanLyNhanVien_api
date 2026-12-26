import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { NavLink, useParams } from "react-router-dom";
import {
  EmptyState,
  ErrorState,
  LoadingState,
} from "../components/StatusState";
import { getNhanVienDetailThunk } from "../redux/reducers/nhanVienReducer";
import {
  formatCurrencyVND,
  tinhTongLuong,
  xepLoaiNhanVien,
} from "../utils/nhanVienHelper";

const NhanVienDetail = () => {
  const { maNhanVien } = useParams();
  const dispatch = useDispatch();

  const { nhanVienDetail, isDetailLoading, detailError } = useSelector(
    (state) => state.nhanVienReducer,
  );

  useEffect(() => {
    if (maNhanVien) {
      dispatch(getNhanVienDetailThunk(maNhanVien));
    }
  }, [dispatch, maNhanVien]);

  const tongLuong = nhanVienDetail
    ? tinhTongLuong(nhanVienDetail.luongCoBan, nhanVienDetail.heSoChucVu)
    : 0;
  const xepLoai = nhanVienDetail
    ? xepLoaiNhanVien(nhanVienDetail.soGioLamTrongThang)
    : null;

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-8">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <NavLink to="/nhan-vien" className="btn btn-sm btn-outline-secondary">
              <i className="fa-solid fa-arrow-left me-1" aria-hidden="true" />
              Quay lại danh sách
            </NavLink>
            {nhanVienDetail && (
              <NavLink
                to={`/nhan-vien/sua/${nhanVienDetail.maNhanVien}`}
                className="btn btn-sm btn-warning"
              >
                <i className="fa-solid fa-pen-to-square me-1" aria-hidden="true" />
                Chỉnh sửa
              </NavLink>
            )}
          </div>

          {isDetailLoading && (
            <LoadingState message={`Đang tải hồ sơ nhân viên #${maNhanVien}...`} />
          )}

          {!isDetailLoading && detailError && (
            <ErrorState
              message={detailError}
              onRetry={() => dispatch(getNhanVienDetailThunk(maNhanVien))}
            />
          )}

          {!isDetailLoading && !detailError && !nhanVienDetail && (
            <EmptyState
              title="Không tìm thấy nhân viên"
              description={`Không có dữ liệu cho mã nhân viên ${maNhanVien}.`}
              actionTo="/nhan-vien"
              actionLabel="Về danh sách nhân viên"
            />
          )}

          {!isDetailLoading && !detailError && nhanVienDetail && (
            <div className="card border-0 shadow-sm">
              <div className="card-header bg-dark text-white p-3 d-flex justify-content-between align-items-center">
                <div>
                  <span className="small text-secondary d-block">
                    Hồ sơ nhân viên
                  </span>
                  <h3 className="h4 mb-0">{nhanVienDetail.tenNhanVien}</h3>
                </div>
                <span className={`badge fs-6 ${xepLoai.badgeClass}`}>
                  {xepLoai.label}
                </span>
              </div>

              <div className="card-body p-4">
                <div className="row g-3">
                  <div className="col-sm-6">
                    <div className="p-3 rounded-3 bg-light border h-100">
                      <div className="small text-secondary">Mã nhân viên</div>
                      <div className="fs-5 fw-bold nv-tabular">
                        {nhanVienDetail.maNhanVien}
                      </div>
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="p-3 rounded-3 bg-light border h-100">
                      <div className="small text-secondary">Chức vụ</div>
                      <div className="fs-5 fw-bold">
                        {nhanVienDetail.chucVu}{" "}
                        <span className="text-secondary fs-6 fw-normal">
                          (Hệ số {nhanVienDetail.heSoChucVu})
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="p-3 rounded-3 bg-light border h-100">
                      <div className="small text-secondary">Lương cơ bản</div>
                      <div className="fs-5 fw-bold nv-tabular">
                        {formatCurrencyVND(nhanVienDetail.luongCoBan)}
                      </div>
                    </div>
                  </div>
                  <div className="col-sm-6">
                    <div className="p-3 rounded-3 bg-light border h-100">
                      <div className="small text-secondary">
                        Số giờ làm trong tháng
                      </div>
                      <div className="fs-5 fw-bold nv-tabular">
                        {nhanVienDetail.soGioLamTrongThang} giờ
                      </div>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="p-3 rounded-3 bg-success-subtle border border-success-subtle d-flex flex-wrap justify-content-between align-items-center">
                      <div>
                        <div className="small text-success-emphasis">
                          Tổng lương tháng (Lương cơ bản × Hệ số chức vụ)
                        </div>
                        <div className="fs-3 fw-bold text-success nv-tabular">
                          {formatCurrencyVND(tongLuong)}
                        </div>
                      </div>
                      <span className="small text-secondary nv-tabular">
                        {formatCurrencyVND(nhanVienDetail.luongCoBan)} ×{" "}
                        {nhanVienDetail.heSoChucVu}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NhanVienDetail;
