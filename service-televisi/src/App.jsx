import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/login";
import Register from "./pages/Register";
import DashboardUser from "./pages/user/UserDashboard";
import DashboardAdmin from "./pages/admin/AdminDashboard";
import UserService from "./pages/user/UserService";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* USER */}
        
        <Route path="/user/UserDashboard" element={<DashboardUser />} />
        <Route path="/user/UserService" element={<UserService />} />

        {/* ADMIN */}
        <Route path="/admin/AdminDashboard" element={<DashboardAdmin />} />
      </Routes>
    </BrowserRouter>
  );
}
