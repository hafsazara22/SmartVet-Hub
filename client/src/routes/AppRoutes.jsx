import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "../components/Navbar";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import NotFound from "../pages/NotFound";

import PetProfiles from "../pages/pets/PetProfiles";
import AddPet from "../pages/pets/AddPet";
import EditPet from "../pages/pets/EditPet";

import Appointments from "../pages/Appointments/Appointments";
import AddAppointment from "../pages/Appointments/AddAppointment";
import EditAppointment from "../pages/Appointments/EditAppointment";

import ProtectedRoute from "../components/ProtectedRoute";

function AppRoutes() {
  return (
    <BrowserRouter>

      {/* Navbar */}
      <Navbar />

      <Routes>

        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Protected Pet routes */}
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

        {/* Protected Appointment routes */}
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

        {/* 404 */}
        <Route path="*" element={<NotFound />} />

      </Routes>

    </BrowserRouter>
  );
}

export default AppRoutes;