import { createRoot } from "react-dom/client";
import { createBrowserHistory } from "history";
import { Provider } from "react-redux";
import {
  Navigate,
  Route,
  Routes,
  unstable_HistoryRouter as HistoryRouter,
} from "react-router-dom";
import "./assets/css/main.css";
import Dashboard from "./pages/AdminPages/Dashboard";
import CreateAndEditNhanVien from "./pages/CreateAndEditNhanVien";
import HomePage from "./pages/HomePage";
import NhanVienDetail from "./pages/NhanVienDetail";
import NhanVienManagement from "./pages/NhanVienManagement";
import { store } from "./redux/store";
import AdminTemplate from "./templates/AdminTemplate";
import HomeTemplate from "./templates/HomeTemplate";

export const history = createBrowserHistory();

createRoot(document.getElementById("root")).render(
  <HistoryRouter history={history}>
    <Provider store={store}>
      <Routes>
        <Route path="/" element={<HomeTemplate />}>
          <Route index element={<HomePage />} />
          <Route path="index" element={<HomePage />} />
          <Route path="nhan-vien" element={<NhanVienManagement />} />
          <Route path="nhan-vien/them" element={<CreateAndEditNhanVien />} />
          <Route
            path="nhan-vien/sua/:maNhanVien"
            element={<CreateAndEditNhanVien />}
          />
          <Route
            path="nhan-vien/chi-tiet/:maNhanVien"
            element={<NhanVienDetail />}
          />
        </Route>

        <Route path="/admin" element={<AdminTemplate />}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="nhan-vien" element={<NhanVienManagement />} />
          <Route path="nhan-vien/them" element={<CreateAndEditNhanVien />} />
          <Route
            path="nhan-vien/sua/:maNhanVien"
            element={<CreateAndEditNhanVien />}
          />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Provider>
  </HistoryRouter>,
);
