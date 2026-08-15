const express = require("express");

const {
  addAppointment,
  getMyAppointments,
  updateAppointment,
  deleteAppointment,
} = require("../controllers/appointmentController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

// Add appointment
router.post("/", protect, addAppointment);

// Get logged-in user's appointments
router.get("/", protect, getMyAppointments);

// Update appointment
router.put("/:id", protect, updateAppointment);

// Delete appointment
router.delete("/:id", protect, deleteAppointment);

module.exports = router;