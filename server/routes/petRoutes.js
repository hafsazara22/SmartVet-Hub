const express = require("express");

const {
  addPet,
  getMyPets,
} = require("../controllers/petController");

const protect = require("../middleware/authMiddleware");

const router = express.Router();

// Add a new pet
router.post("/", protect, addPet);

// Get logged-in user's pets
router.get("/", protect, getMyPets);

module.exports = router;