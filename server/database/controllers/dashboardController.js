const Pet = require("../models/Pet");
const Appointment = require("../models/Appointment");

// Get dashboard statistics
const getDashboardStats = async (req, res) => {
  try {
    const ownerId = req.user.id;

    const petCount = await Pet.countDocuments({
      owner: ownerId,
    });

    const appointmentCount = await Appointment.countDocuments({
      owner: ownerId,
      status: "Scheduled",
    });

    res.status(200).json({
      pets: petCount,
      appointments: appointmentCount,
      healthRecords: 0,
      veterinarians: 0,
    });
  } catch (error) {
    console.error("DASHBOARD ERROR:", error);

    res.status(500).json({
      message: "Failed to fetch dashboard statistics",
      error: error.message,
    });
  }
};

module.exports = {
  getDashboardStats,
};