import { Routes, Route } from "react-router-dom";

import AdminLayout from "../components/layout/AdminLayout";

import AdminDashboardPage from "../pages/admin/AdminDashboardPage";

import ManageUsersPage from "../pages/admin/ManageUsersPage";
import ManageDentistsPage from "../pages/admin/ManageDentistPage";
import ManageAppointmentsPage from "../pages/admin/ManageAppointmentsPage";
import ManagePaymentsPage from "../pages/admin/ManagePaymentsPage";
import ManagePatientsPage from "../pages/admin/ManagePatientsPage";
import InventoryPage from "../pages/admin/InventoryPage";
import ReportsPage from "../pages/admin/ReportPage";

const AdminRoutes = () => {
  return (
    <Routes>

      <Route
        path="/"
        element={<AdminLayout />}
      >

        {/* DASHBOARD */}

        <Route
          path="dashboard"
          element={<AdminDashboardPage />}
        />

        {/* USERS */}

        <Route
          path="users"
          element={<ManageUsersPage />}
        />


        {/* DENTISTS */}
        <Route
          path="dentists"
          element={<ManageDentistsPage />}
        />
        {/* APPOINTMENTS */}
        <Route
          path="appointments"
          element={<ManageAppointmentsPage />}
        />
        {/* PATIENTS */}
        <Route
          path="patients"
          element={<ManagePatientsPage />}
        />
        {/* PAYMENTS */}
        <Route
          path="payments"
          element={<ManagePaymentsPage />}
        />
        {/* INVENTORY */}
        <Route
          path="inventory"
          element={<InventoryPage />}
        />
        {/* REPORTS */}
        <Route 
          path="report"
          element={<ReportsPage/>}
          />
        

      </Route>

    </Routes>
  );
};

export default AdminRoutes;