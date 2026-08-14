import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "../components/Navbar";
import ProtectedRoute from "../components/ProtectedRoute";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import NotFound from "../pages/NotFound";

// Pet Profiles
import AddPet from "../pages/pets/AddPet";
import PetProfiles from "../pages/pets/PetProfiles";
import EditPet from "../pages/pets/EditPet";

// Appointments
import Appointments from "../pages/Appointments/Appointments";
import AddAppointment from "../pages/Appointments/AddAppointment";
import EditAppointment from "../pages/Appointments/EditAppointment";

// Health Records
import HealthRecords from "../pages/HealthRecords/HealthRecords";
import AddHealthRecord from "../pages/HealthRecords/AddHealthRecord";
import EditHealthRecord from "../pages/HealthRecords/EditHealthRecord";

// Veterinarians
import Veterinarians from "../pages/Veterinarians/Veterinarians";
import AddVeterinarian from "../pages/Veterinarians/AddVeterinarian";
import EditVeterinarian from "../pages/Veterinarians/EditVeterinarian";

// Admin
import AdminDashboard from "../pages/Admin/AdminDashboard";
import ManageUsers from "../pages/Admin/ManageUsers";
import ManageVeterinarians from "../pages/Admin/ManageVeterinarians";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>

        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Pets */}
        <Route
          path="/pets"
          element={
            <ProtectedRoute>
              <PetProfiles />
            </ProtectedRoute>
          }
        />

        <Route
          path="/pets/add"
          element={
            <ProtectedRoute>
              <AddPet />
            </ProtectedRoute>
          }
        />

        <Route
          path="/pets/edit/:id"
          element={
            <ProtectedRoute>
              <EditPet />
            </ProtectedRoute>
          }
        />

        {/* Appointments */}
        <Route
          path="/appointments"
          element={
            <ProtectedRoute>
              <Appointments />
            </ProtectedRoute>
          }
        />

        <Route
          path="/appointments/add"
          element={
            <ProtectedRoute>
              <AddAppointment />
            </ProtectedRoute>
          }
        />

        <Route
          path="/appointments/edit/:id"
          element={
            <ProtectedRoute>
              <EditAppointment />
            </ProtectedRoute>
          }
        />

        {/* Health Records */}
        <Route
          path="/health-records"
          element={
            <ProtectedRoute>
              <HealthRecords />
            </ProtectedRoute>
          }
        />

        <Route
          path="/health-records/add"
          element={
            <ProtectedRoute>
              <AddHealthRecord />
            </ProtectedRoute>
          }
        />

        <Route
          path="/health-records/edit/:id"
          element={
            <ProtectedRoute>
              <EditHealthRecord />
            </ProtectedRoute>
          }
        />

        {/* Veterinarians */}
        <Route
          path="/veterinarians"
          element={
            <ProtectedRoute>
              <Veterinarians />
            </ProtectedRoute>
          }
        />

        <Route
          path="/veterinarians/add"
          element={
            <ProtectedRoute>
              <AddVeterinarian />
            </ProtectedRoute>
          }
        />

        <Route
          path="/veterinarians/edit/:id"
          element={
            <ProtectedRoute>
              <EditVeterinarian />
            </ProtectedRoute>
          }
        />

        {/* Admin */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/users"
          element={
            <ProtectedRoute>
              <ManageUsers />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/veterinarians"
          element={
            <ProtectedRoute>
              <ManageVeterinarians />
            </ProtectedRoute>
          }
        />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />

      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;