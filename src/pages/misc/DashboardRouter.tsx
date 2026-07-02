import { useAuth } from "../../hooks/useAuth";
import AdminDashboardPage from "../admin/AdminDashboardPage";
import DentistDashboardPage from "../dentist/DentistDashboardPage";
import PatientDashboardPage from "../patient/PatientDashboardPage";

const DashboardRouter = () => {
  const { user } = useAuth();

  if (!user) return null;

  switch (user.role) {
    case "admin":
      return <AdminDashboardPage />;

    case "dentist":
      return <DentistDashboardPage />;

    case "patient":
      return <PatientDashboardPage />;

    default:
      return <div>No autorizado</div>;
  }
};

export default DashboardRouter;