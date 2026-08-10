
import { BrowserRouter, Routes, Route } from "react-router-dom";



// 🔐 Protección
import ProtectedRoute from "./ProtectedRoute";

// 📄 Public pages
import HomePage from "../pages/public/HomePage";
import LoginPage from "../pages/public/LoginPage";
import RegisterPatientPage from "../pages/public/RegisterPatientPage";
import RegisterDentistPage from "../pages/public/RegisterDentistPage";
import DashboardRouter from "../pages/misc/DashboardRouter";

// 🧱 Layouts
import PatientLayout from "../components/layout/PatientLayout";
import DentistLayout from "../components/layout/DentistLayout";
import AdminLayout from "../components/layout/AdminLayout";

// 👤 Patient pages
import PatientDashboardPage from "../pages/patient/PatientDashboardPage";
import FindDentistPage from "../pages/patient/FindDentistPage";
import DentistDetailsPage from "../pages/patient/DentistDetailsPage";
import BookAppointmentPage from "../pages/patient/BookAppointmentPage";
import MyAppointmentsPage from "../pages/patient/MyAppointmentsPage";
import AppointmentDetailsPage from "../pages/patient/AppointmentDetailsPage";
import PaymentPage from "../pages/patient/PaymentPage";
import PaymentSuccessPage from "../pages/patient/PaymentSuccessPage";
import MedicalRecordsPage from "../pages/patient/MedicalRecordsPage";
import PatientPrescriptionsPage from "../pages/patient/PatientPrescriptionsPage";
import MedicalRecordDetailsPage from "../pages/patient/MedicalRecordDetailsPage";

// 🦷 Dentist pages
import DentistDashboardPage from "../pages/dentist/DentistDashboardPage";
import DentistAppointmentsPage from "../pages/dentist/DentistAppointmentsPage";
import DentistCalendarPage from "../pages/dentist/DentistCalendarPage";
import MaterialsManagementPage from "../pages/dentist/MaterialsManagementPage";
import DentistSchedulePage from "../pages/dentist/DentistSchedulePage";
import ManageSchedulePage from "../pages/dentist/ManageSchedulePage";
import DentistPrescriptionsPage from "../pages/dentist/DentistPrescriptionsPage";

// 🛠️ Admin page
import AdminRoutes from "./AdminRoutes";
import AdminDashboardPage from "../pages/admin/AdminDashboardPage";
import ManageUsersPage from "../pages/admin/ManageUsersPage";
import ManageDentistsPage from "../pages/admin/ManageDentistPage";
import ManageAppointmentsPage from "../pages/admin/ManageAppointmentsPage";
import ManagePaymentsPage from "../pages/admin/ManagePaymentsPage";
import ManagePatientsPage from "../pages/admin/ManagePatientsPage";
import InventoryPage from "../pages/admin/InventoryPage";
import ReportsPage from "../pages/admin/ReportPage";
import ForgotPasswordPage from "../pages/public/ForgotPasswordPage";
import AboutPage from "../pages/public/AboutPage";
import ProfilePage from "../pages/profile/ProfilePage";
import EditProfilePage from "../pages/profile/EditProfilePage";


//Chatbot
//import FloatingChatButton from "../components/chatbot/FloatingChatButton";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* 🌐 RUTAS PÚBLICAS */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register/patient" element={<RegisterPatientPage />} />
        <Route path="/register/dentist" element={<RegisterDentistPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/dashboard" element={<DashboardRouter />} />
      

        {/* 👤 RUTAS PATIENT */}
        <Route
          path="/patient"
          element={
            <ProtectedRoute allowedRoles={["PATIENT"]}>
              <PatientLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<PatientDashboardPage />} />
          <Route path="find-dentist" element={<FindDentistPage />} />
          <Route path="dentist/:id" element={<DentistDetailsPage />} />
          <Route path="book-appointment/:id" element={<BookAppointmentPage />} />
          <Route path="appointments" element={<MyAppointmentsPage />} />
          <Route path="appointment/:id" element={<AppointmentDetailsPage />} />
          <Route path="payment/:id" element={<PaymentPage />} />
          <Route path="payment-success" element={<PaymentSuccessPage />} />
          <Route path="medical-records" element={<MedicalRecordsPage />} />
          <Route path="medical-records/:id" element={<MedicalRecordDetailsPage />} />
          <Route path="prescriptions" element={<PatientPrescriptionsPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="profile/edit" element={<EditProfilePage />} />
          

        </Route>

        {/* 🦷 RUTAS DENTIST */}
        <Route
          path="/dentist"
          element={
            <ProtectedRoute allowedRoles={["DENTIST"]}>
              <DentistLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<DentistDashboardPage />} />
          <Route path="appointments" element={<DentistAppointmentsPage />} />
          <Route path="calendar" element={<DentistCalendarPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="profile/edit" element={<EditProfilePage />} />
          <Route path="materials" element={<MaterialsManagementPage />} />
          <Route path="schedule" element={<ManageSchedulePage />} />
          <Route path="medical-records" element={<MedicalRecordsPage />} />
          <Route path = "prescriptions" element={<DentistPrescriptionsPage />} />
          
          
          {/* Aquí puedes agregar más rutas del dentista */}
        </Route>

        {/* 🛠️ RUTAS ADMIN */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["ADMIN"]}>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route path="dashboard" element={<AdminDashboardPage />} />
          <Route path="users" element={<ManageUsersPage />} />
          <Route path="dentists" element={<ManageDentistsPage />} />
          <Route path="appointments" element={<ManageAppointmentsPage />} />
          <Route path="patients" element={<ManagePatientsPage />} />
          <Route path="payments" element={<ManagePaymentsPage />} />
          <Route path="inventory" element={<InventoryPage />} />
          <Route path="reports" element={<ReportsPage />} />
          <Route path="/admin/appointments" element={<ManageAppointmentsPage />}
/>

          {/* Aquí puedes agregar más rutas del administrador */}
        </Route>

        {/* ❌ 404 opcional */}
        {/* <Route path="*" element={<NotFoundPage />} /> */}

      </Routes>
    </BrowserRouter>
  );
}


export default AppRoutes;
