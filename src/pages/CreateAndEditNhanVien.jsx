import { useFormik } from "formik";
import React, { useEffect, useState } from "react";
import { NavLink, useLocation, useMatch, useNavigate, useParams } from "react-router-dom";
import * as Yup from "yup";
import { ErrorState, LoadingState } from "../components/StatusState";
import { nhanVienService } from "../services/nhanVienService";
import {
  CHUC_VU_OPTIONS,
  formatCurrencyVND,
  getApiErrorMessage,
  getHeSoByChucVu,
  tinhTongLuong,
  xepLoaiNhanVien,
} from "../utils/nhanVienHelper";

const DEFAULT_VALUES = {
  maNhanVien: "",
  tenNhanVien: "",
  chucVu: "Nhân viên",
  heSoChucVu: 1,
  luongCoBan: "",
  soGioLamTrongThang: "",
};

const validationSchema = Yup.object({
  maNhanVien: Yup.number()
    .typeError("Mã nhân viên phải là số")
    .integer("Mã nhân viên phải là số nguyên")
    .positive("Mã nhân viên phải lớn hơn 0")
    .required("Mã nhân viên không được để trống"),
  tenNhanVien: Yup.string()
    .trim()
    .min(2, "Tên nhân viên tối thiểu 2 ký tự")
    .required("Tên nhân viên không được để trống"),
  chucVu: Yup.string().required("Vui lòng chọn chức vụ"),
  heSoChucVu: Yup.number()
    .typeError("Hệ số chức vụ phải là số")
    .integer("Hệ số chức vụ phải là số nguyên")
    .min(1, "Hệ số chức vụ tối thiểu là 1")
    .max(10, "Hệ số chức vụ tối đa là 10")
    .required("Hệ số chức vụ không được để trống"),
  luongCoBan: Yup.number()
    .typeError("Lương cơ bản phải là số")
    .min(1000000, "Lương cơ bản tối thiểu 1.000.000 VNĐ")
    .max(200000000, "Lương cơ bản tối đa 200.000.000 VNĐ")
    .required("Lương cơ bản không được để trống"),
  soGioLamTrongThang: Yup.number()
    .typeError("Số giờ làm phải là số")
    .min(1, "Số giờ làm phải lớn hơn 0")
    .max(300, "Số giờ làm tối đa 300 giờ/tháng")
    .required("Số giờ làm không được để trống"),
});

const CreateAndEditNhanVien = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const params = useParams();

  const matchHomeEdit = useMatch("/nhan-vien/sua/:maNhanVien");
  const matchAdminEdit = useMatch("/admin/nhan-vien/sua/:maNhanVien");
  const maNhanVienParam =
    matchHomeEdit?.params?.maNhanVien ||
    matchAdminEdit?.params?.maNhanVien ||
    params.maNhanVien;
  const isEdit = Boolean(maNhanVienParam);

  const isAdminRoute = location.pathname.startsWith("/admin");
  const listPath = isAdminRoute ? "/admin/nhan-vien" : "/nhan-vien";

  const [detailState, setDetailState] = useState({
    loadedForId: null,
    data: null,
    error: null,
  });
  const [submitError, setSubmitError] = useState(null);

  useEffect(() => {
    if (!isEdit) return;
    let isCancelled = false;

    nhanVienService
      .layThongTinNhanVien(maNhanVienParam)
      .then((res) => {
        if (isCancelled) return;
        const detail = res.data?.content ?? res.data;
        if (!detail || detail.maNhanVien === undefined) {
          setDetailState({
            loadedForId: maNhanVienParam,
            data: null,
            error: "Không tìm thấy thông tin nhân viên cần cập nhật.",
          });
        } else {
          setDetailState({
            loadedForId: maNhanVienParam,
            data: {
              maNhanVien: detail.maNhanVien ?? "",
              tenNhanVien: detail.tenNhanVien ?? "",
              chucVu: detail.chucVu ?? "Nhân viên",
              heSoChucVu: detail.heSoChucVu ?? 1,
              luongCoBan: detail.luongCoBan ?? "",
              soGioLamTrongThang: detail.soGioLamTrongThang ?? "",
            },
            error: null,
          });
        }
      })
      .catch((err) => {
        if (isCancelled) return;
        setDetailState({
          loadedForId: maNhanVienParam,
          data: null,
          error: getApiErrorMessage(err, "Không thể tải thông tin nhân viên."),
        });
      });

    return () => {
      isCancelled = true;
    };
  }, [isEdit, maNhanVienParam]);

  const isLoadingDetail = isEdit && detailState.loadedForId !== maNhanVienParam;
  const detailError =
    isEdit && detailState.loadedForId === maNhanVienParam
      ? detailState.error
      : null;
  const initialValues =
    isEdit && detailState.loadedForId === maNhanVienParam && detailState.data
      ? detailState.data
      : DEFAULT_VALUES;

  const nhanVienForm = useFormik({
    enableReinitialize: true,
    initialValues,
    validationSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setSubmitError(null);
      const payload = {
        maNhanVien: Number(values.maNhanVien),
        tenNhanVien: values.tenNhanVien.trim(),
        chucVu: values.chucVu.trim(),
        heSoChucVu: Number(values.heSoChucVu),
        luongCoBan: Number(values.luongCoBan),
        soGioLamTrongThang: Number(values.soGioLamTrongThang),
      };

      try {
        if (isEdit) {
          await nhanVienService.capNhatThongTinNhanVien(
            maNhanVienParam,
            payload,
          );
        } else {
          await nhanVienService.themNhanVien(payload);
        }
        navigate(listPath);
      } catch (err) {
        setSubmitError(
          getApiErrorMessage(
            err,
            isEdit
              ? "Cập nhật thông tin nhân viên thất bại."
              : "Thêm nhân viên mới thất bại.",
          ),
        );
      } finally {
        setSubmitting(false);
      }
    },
  });

  const handleChucVuChange = (e) => {
    const selected = e.target.value;
    nhanVienForm.setFieldValue("chucVu", selected);
    if (selected) {
      nhanVienForm.setFieldValue("heSoChucVu", getHeSoByChucVu(selected));
    }
  };

  const hasCustomChucVu =
    nhanVienForm.values.chucVu &&
    !CHUC_VU_OPTIONS.some((opt) => opt.value === nhanVienForm.values.chucVu);

  const previewTongLuong = tinhTongLuong(
    nhanVienForm.values.luongCoBan,
    nhanVienForm.values.heSoChucVu,
  );
  const previewXepLoai = xepLoaiNhanVien(nhanVienForm.values.soGioLamTrongThang);

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-8">
          <div className="mb-3">
            <NavLink to={listPath} className="btn btn-sm btn-outline-secondary">
              <i className="fa-solid fa-arrow-left me-1" aria-hidden="true" />
              Quay lại danh sách
            </NavLink>
          </div>

          <div className="card border-0 shadow-sm">
            <div className="card-header bg-primary text-white py-3">
              <h4 className="mb-0">
                {isEdit
                  ? `Cập nhật nhân viên #${maNhanVienParam}`
                  : "Thêm nhân viên mới"}
              </h4>
            </div>

            <div className="card-body p-4">
              {isLoadingDetail && (
                <LoadingState message="Đang tải thông tin nhân viên..." />
              )}

              {!isLoadingDetail && detailError && (
                <ErrorState message={detailError} />
              )}

              {!isLoadingDetail && !detailError && (
                <form onSubmit={nhanVienForm.handleSubmit} noValidate>
                  {submitError && (
                    <div className="alert alert-danger" role="alert">
                      <i className="fa-solid fa-circle-exclamation me-2" aria-hidden="true" />
                      {submitError}
                    </div>
                  )}

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label htmlFor="maNhanVien" className="form-label">
                        Mã nhân viên
                      </label>
                      <input
                        type="number"
                        className="form-control"
                        id="maNhanVien"
                        name="maNhanVien"
                        placeholder="Ví dụ: 1001"
                        disabled={isEdit}
                        value={nhanVienForm.values.maNhanVien}
                        onChange={nhanVienForm.handleChange}
                        onBlur={nhanVienForm.handleBlur}
                      />
                      {nhanVienForm.touched.maNhanVien &&
                        nhanVienForm.errors.maNhanVien && (
                          <div className="text-danger small mt-1">
                            {nhanVienForm.errors.maNhanVien}
                          </div>
                        )}
                    </div>

                    <div className="col-md-6 mb-3">
                      <label htmlFor="tenNhanVien" className="form-label">
                        Tên nhân viên
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        id="tenNhanVien"
                        name="tenNhanVien"
                        placeholder="Nhập họ và tên"
                        value={nhanVienForm.values.tenNhanVien}
                        onChange={nhanVienForm.handleChange}
                        onBlur={nhanVienForm.handleBlur}
                      />
                      {nhanVienForm.touched.tenNhanVien &&
                        nhanVienForm.errors.tenNhanVien && (
                          <div className="text-danger small mt-1">
                            {nhanVienForm.errors.tenNhanVien}
                          </div>
                        )}
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label htmlFor="chucVu" className="form-label">
                        Chức vụ
                      </label>
                      <select
                        className="form-select"
                        id="chucVu"
                        name="chucVu"
                        value={nhanVienForm.values.chucVu}
                        onChange={handleChucVuChange}
                        onBlur={nhanVienForm.handleBlur}
                      >
                        <option value="">Chọn chức vụ</option>
                        {CHUC_VU_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label} (Hệ số {opt.heSo})
                          </option>
                        ))}
                        {hasCustomChucVu && (
                          <option value={nhanVienForm.values.chucVu}>
                            {nhanVienForm.values.chucVu}
                          </option>
                        )}
                      </select>
                      {nhanVienForm.touched.chucVu &&
                        nhanVienForm.errors.chucVu && (
                          <div className="text-danger small mt-1">
                            {nhanVienForm.errors.chucVu}
                          </div>
                        )}
                    </div>

                    <div className="col-md-6 mb-3">
                      <label htmlFor="heSoChucVu" className="form-label">
                        Hệ số chức vụ
                      </label>
                      <input
                        type="number"
                        className="form-control"
                        id="heSoChucVu"
                        name="heSoChucVu"
                        min={1}
                        max={10}
                        value={nhanVienForm.values.heSoChucVu}
                        onChange={nhanVienForm.handleChange}
                        onBlur={nhanVienForm.handleBlur}
                      />
                      {nhanVienForm.touched.heSoChucVu &&
                        nhanVienForm.errors.heSoChucVu && (
                          <div className="text-danger small mt-1">
                            {nhanVienForm.errors.heSoChucVu}
                          </div>
                        )}
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label htmlFor="luongCoBan" className="form-label">
                        Lương cơ bản (VNĐ)
                      </label>
                      <input
                        type="number"
                        className="form-control"
                        id="luongCoBan"
                        name="luongCoBan"
                        placeholder="Ví dụ: 8000000"
                        value={nhanVienForm.values.luongCoBan}
                        onChange={nhanVienForm.handleChange}
                        onBlur={nhanVienForm.handleBlur}
                      />
                      {nhanVienForm.touched.luongCoBan &&
                        nhanVienForm.errors.luongCoBan && (
                          <div className="text-danger small mt-1">
                            {nhanVienForm.errors.luongCoBan}
                          </div>
                        )}
                    </div>

                    <div className="col-md-6 mb-3">
                      <label htmlFor="soGioLamTrongThang" className="form-label">
                        Số giờ làm trong tháng
                      </label>
                      <input
                        type="number"
                        className="form-control"
                        id="soGioLamTrongThang"
                        name="soGioLamTrongThang"
                        placeholder="Ví dụ: 180"
                        value={nhanVienForm.values.soGioLamTrongThang}
                        onChange={nhanVienForm.handleChange}
                        onBlur={nhanVienForm.handleBlur}
                      />
                      {nhanVienForm.touched.soGioLamTrongThang &&
                        nhanVienForm.errors.soGioLamTrongThang && (
                          <div className="text-danger small mt-1">
                            {nhanVienForm.errors.soGioLamTrongThang}
                          </div>
                        )}
                    </div>
                  </div>

                  <div className="p-3 bg-light border rounded-3 mb-4 d-flex flex-wrap justify-content-between align-items-center gap-2">
                    <div>
                      <span className="text-secondary small d-block">
                        Tổng lương dự kiến
                      </span>
                      <strong className="text-success fs-5 nv-tabular">
                        {formatCurrencyVND(previewTongLuong)}
                      </strong>
                    </div>
                    <div className="text-md-end">
                      <span className="text-secondary small d-block">
                        Xếp loại dự kiến
                      </span>
                      <span className={`badge ${previewXepLoai.badgeClass}`}>
                        {previewXepLoai.label}
                      </span>
                    </div>
                  </div>

                  <div className="d-flex justify-content-end gap-2">
                    <NavLink to={listPath} className="btn btn-outline-secondary">
                      Hủy
                    </NavLink>
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={nhanVienForm.isSubmitting}
                    >
                      {nhanVienForm.isSubmitting
                        ? "Đang lưu..."
                        : isEdit
                          ? "Cập nhật nhân viên"
                          : "Thêm nhân viên"}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateAndEditNhanVien;
