const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createChallenge,
  getChallenges,
  getChallengeById,
  updateChallenge,
  deleteChallenge,
} = require("../controllers/challengeController");

// Create Challenge
router.post("/", protect, createChallenge);

// Get All Challenges
router.get("/", getChallenges);

// Get Single Challenge
router.get("/:id", getChallengeById);

// Update Challenge
router.put("/:id", protect, updateChallenge);

// Delete Challenge
router.delete("/:id", protect, deleteChallenge);

module.exports = router;