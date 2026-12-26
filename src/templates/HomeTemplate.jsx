import React from "react";
import { Outlet } from "react-router-dom";
import HeaderHomeRoutes from "../components/HeaderHomeRoutes";

const HomeTemplate = () => {
  return (
    <div className="min-vh-100 d-flex flex-column">
      <HeaderHomeRoutes />
      <main className="flex-grow-1 py-4">
        <Outlet />
      </main>
    </div>
  );
};

export default HomeTemplate;
