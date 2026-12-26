import React from "react";
import { NavLink } from "react-router-dom";

export const LoadingState = ({ message = "Đang tải dữ liệu..." }) => (
  <div className="d-flex flex-column align-items-center justify-content-center py-5 text-secondary">
    <div className="spinner-border text-primary mb-3" role="status">
      <span className="visually-hidden">{message}</span>
    </div>
    <p className="mb-0">{message}</p>
  </div>
);

export const ErrorState = ({ message, onRetry }) => (
  <div className="alert alert-danger d-flex flex-wrap align-items-center justify-content-between gap-2 my-3" role="alert">
    <div>
      <i className="fa-solid fa-circle-exclamation me-2" aria-hidden="true" />
      <span>{message || "Đã xảy ra lỗi khi tải dữ liệu."}</span>
    </div>
    {onRetry && (
      <button type="button" className="btn btn-sm btn-outline-danger" onClick={onRetry}>
        <i className="fa-solid fa-rotate-right me-1" aria-hidden="true" />
        Thử lại
      </button>
    )}
  </div>
);

export const EmptyState = ({
  title = "Chưa có dữ liệu nhân viên",
  description = "Hiện tại chưa có nhân viên nào phù hợp.",
  actionTo,
  actionLabel = "Thêm nhân viên mới",
}) => (
  <div className="text-center py-5 px-3 bg-white border rounded-3 my-3">
    <i className="fa-solid fa-users-slash fa-2x text-secondary mb-3" aria-hidden="true" />
    <h5 className="fw-semibold mb-1">{title}</h5>
    <p className="text-secondary mb-3">{description}</p>
    {actionTo && (
      <NavLink to={actionTo} className="btn btn-primary btn-sm">
        <i className="fa-solid fa-plus me-1" aria-hidden="true" />
        {actionLabel}
      </NavLink>
    )}
  </div>
);
