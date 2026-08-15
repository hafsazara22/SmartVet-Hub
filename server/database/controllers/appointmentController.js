const Appointment = require("../models/Appointment");

// Add appointment
const addAppointment = async (req, res) => {
  try {
    const {
      pet,
      veterinarian,
      appointmentDate,
      appointmentTime,
      reason,
      notes,
    } = req.body;

    if (!pet || !appointmentDate || !appointmentTime || !reason) {
      return res.status(400).json({
        message: "Please provide all required appointment details",
      });
    }

    const appointmentData = {
      owner: req.user.id,
      pet,
      appointmentDate,
      appointmentTime,
      reason,
      notes,
    };

    // Only add veterinarian if a value was actually selected
    if (veterinarian) {
      appointmentData.veterinarian = veterinarian;
    }

    const appointment = await Appointment.create(appointmentData);

    res.status(201).json({
      message: "Appointment added successfully",
      appointment,
    });
  } catch (error) {
    console.error("ADD APPOINTMENT ERROR:", error);

    res.status(500).json({
      message: "Failed to add appointment",
      error: error.message,
    });
  }
};


// Get logged-in user's appointments
const getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({
      owner: req.user.id,
    })
      .populate("pet", "name species breed")
      .populate("veterinarian", "name email")
      .sort({ appointmentDate: 1 });

    res.status(200).json({
      message: "Appointments fetched successfully",
      appointments,
    });
  } catch (error) {
    console.error("GET APPOINTMENTS ERROR:", error);

    res.status(500).json({
      message: "Failed to fetch appointments",
      error: error.message,
    });
  }
};


// Update appointment
const updateAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findOne({
      _id: req.params.id,
      owner: req.user.id,
    });

    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found",
      });
    }

    const {
      pet,
      veterinarian,
      appointmentDate,
      appointmentTime,
      reason,
      status,
      notes,
    } = req.body;

    // Update required fields
    if (pet) {
      appointment.pet = pet;
    }

    if (appointmentDate) {
      appointment.appointmentDate = appointmentDate;
    }

    if (appointmentTime) {
      appointment.appointmentTime = appointmentTime;
    }

    if (reason) {
      appointment.reason = reason;
    }

    if (status) {
      appointment.status = status;
    }

    // Important:
    // Empty veterinarian should remove the field,
    // not try to save "" as an ObjectId.
    if (veterinarian) {
      appointment.veterinarian = veterinarian;
    } else {
      appointment.veterinarian = undefined;
    }

    if (notes !== undefined) {
      appointment.notes = notes;
    }

    await appointment.save();

    res.status(200).json({
      message: "Appointment updated successfully",
      appointment,
    });
  } catch (error) {
    console.error("UPDATE APPOINTMENT ERROR:", error);

    res.status(500).json({
      message: "Failed to update appointment",
      error: error.message,
    });
  }
};


// Delete appointment
const deleteAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findOneAndDelete({
      _id: req.params.id,
      owner: req.user.id,
    });

    if (!appointment) {
      return res.status(404).json({
        message: "Appointment not found",
      });
    }

    res.status(200).json({
      message: "Appointment deleted successfully",
    });
  } catch (error) {
    console.error("DELETE APPOINTMENT ERROR:", error);

    res.status(500).json({
      message: "Failed to delete appointment",
      error: error.message,
    });
  }
};


module.exports = {
  addAppointment,
  getMyAppointments,
  updateAppointment,
  deleteAppointment,
};