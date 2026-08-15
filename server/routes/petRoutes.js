const express = require("express");

const {
  addPet,
  getMyPets,
  updatePet,
  deletePet,
} = require("../controllers/petController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

// Add a new pet
router.post("/", protect, addPet);

// Get logged-in user's pets
router.get("/", protect, getMyPets);

// Update a pet
router.put("/:id", protect, updatePet);

// Delete a pet
router.delete("/:id", protect, deletePet);

module.exports = router;