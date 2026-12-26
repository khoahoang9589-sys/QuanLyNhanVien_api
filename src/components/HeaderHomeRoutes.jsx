import React from "react";
import { NavLink } from "react-router-dom";

const HeaderHomeRoutes = () => {
  const navLinkClass = ({ isActive }) =>
    isActive ? "nav-link active fw-semibold text-warning" : "nav-link";

  return (
    <header className="sticky-top shadow-sm">
      <nav className="navbar navbar-expand-lg bg-dark" data-bs-theme="dark">
        <div className="container">
          <NavLink className="navbar-brand fw-bold" to="/">
            <i className="fa-solid fa-users-gear me-2 text-warning" aria-hidden="true" />
            Quản Lý Nhân Viên
          </NavLink>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
            aria-controls="mainNavbar"
            aria-expanded="false"
            aria-label="Mở menu điều hướng"
          >
            <span className="navbar-toggler-icon" />
          </button>

          <div className="collapse navbar-collapse" id="mainNavbar">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <NavLink className={navLinkClass} to="/index">
                  Trang chủ
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className={navLinkClass} to="/nhan-vien" end>
                  Danh sách nhân viên
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className={navLinkClass} to="/nhan-vien/them">
                  Thêm nhân viên
                </NavLink>
              </li>
            </ul>

            <div className="d-flex">
              <NavLink className="btn btn-outline-warning btn-sm" to="/admin/dashboard">
                <i className="fa-solid fa-gauge-high me-1" aria-hidden="true" />
                Trang Admin
              </NavLink>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default HeaderHomeRoutes;
