const Pet = require("../models/Pet");

// Add a new pet
const addPet = async (req, res) => {
  try {
    const {
      name,
      species,
      breed,
      gender,
      dateOfBirth,
      weight,
      notes,
    } = req.body;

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

// Update a pet
const updatePet = async (req, res) => {
  try {
    const pet = await Pet.findOne({
      _id: req.params.id,
      owner: req.user.id,
    });

    if (!pet) {
      return res.status(404).json({
        message: "Pet not found",
      });
    }

    const {
      name,
      species,
      breed,
      gender,
      dateOfBirth,
      weight,
      notes,
    } = req.body;

    pet.name = name;
    pet.species = species;
    pet.breed = breed;
    pet.gender = gender;
    pet.dateOfBirth = dateOfBirth;
    pet.weight = weight;
    pet.notes = notes;

    await pet.save();

    res.status(200).json({
      message: "Pet updated successfully",
      pet,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to update pet",
      error: error.message,
    });
  }
};

// Delete a pet
const deletePet = async (req, res) => {
  try {
    const pet = await Pet.findOneAndDelete({
      _id: req.params.id,
      owner: req.user.id,
    });

    if (!pet) {
      return res.status(404).json({
        message: "Pet not found",
      });
    }

    res.status(200).json({
      message: "Pet deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete pet",
      error: error.message,
    });
  }
};

module.exports = {
  addPet,
  getMyPets,
  updatePet,
  deletePet,
};