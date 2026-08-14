const Pet = require("../models/Pet");

// Add a new pet
const addPet = async (req, res) => {
  try {
    const { name, species, breed, gender, dateOfBirth, weight, notes } =
      req.body;

    if (!name || !species || !gender || !dateOfBirth) {
      return res.status(400).json({
        message: "Please provide all required pet details",
      });
    }

    const pet = await Pet.create({
      owner: req.user.id,
      name,
      species,
      breed,
      gender,
      dateOfBirth,
      weight,
      notes,
    });

    res.status(201).json({
      message: "Pet added successfully",
      pet,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to add pet",
      error: error.message,
    });
  }
};

// Get logged-in user's pets
const getMyPets = async (req, res) => {
  try {
    const pets = await Pet.find({
      owner: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      message: "Pets fetched successfully",
      pets,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch pets",
      error: error.message,
    });
  }
};

module.exports = {
  addPet,
  getMyPets,
};