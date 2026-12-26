import React from "react";
import { NavLink, Outlet } from "react-router-dom";

const AdminTemplate = () => {
  const sidebarLinkClass = ({ isActive }) =>
    isActive
      ? "nav-link active fw-semibold text-primary bg-primary-subtle rounded-2"
      : "nav-link text-dark";

  return (
    <div className="min-vh-100 d-flex flex-column">
      <header
        className="navbar sticky-top bg-dark flex-md-nowrap p-0 shadow-sm"
        data-bs-theme="dark"
      >
        <NavLink
          className="navbar-brand col-md-3 col-lg-2 me-0 px-3 py-2 fs-6 text-white fw-semibold"
          to="/admin/dashboard"
        >
          <i className="fa-solid fa-building-user me-2 text-warning" aria-hidden="true" />
          Admin Nhân Sự
        </NavLink>
        <div className="px-3 py-2">
          <NavLink to="/nhan-vien" className="btn btn-sm btn-outline-light">
            <i className="fa-solid fa-arrow-left me-1" aria-hidden="true" />
            Về trang người dùng
          </NavLink>
        </div>
      </header>

      <div className="container-fluid flex-grow-1">
        <div className="row">
          <aside className="sidebar border-end col-md-3 col-lg-2 p-3 bg-white nv-sidebar">
            <ul className="nav flex-column gap-1">
              <li className="nav-item">
                <NavLink className={sidebarLinkClass} to="/admin/dashboard">
                  <i className="fa-solid fa-chart-pie me-2" aria-hidden="true" />
                  Dashboard
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className={sidebarLinkClass} to="/admin/nhan-vien" end>
                  <i className="fa-solid fa-users me-2" aria-hidden="true" />
                  Quản lý nhân viên
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className={sidebarLinkClass} to="/admin/nhan-vien/them">
                  <i className="fa-solid fa-user-plus me-2" aria-hidden="true" />
                  Thêm nhân viên
                </NavLink>
              </li>
            </ul>
          </aside>

          <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4 py-4">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};

export default AdminTemplate;
