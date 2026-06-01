const Challenge = require("../models/Challenge");

// Create Challenge
const createChallenge = async (req, res) => {
  try {
    const { title, description, targetDays } = req.body;

    const challenge = await Challenge.create({
      title,
      description,
      targetDays,
      user: req.user.id,
    });

    res.status(201).json({
      success: true,
      challenge,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Challenges
const getChallenges = async (req, res) => {
  try {
    const challenges = await Challenge.find();

    res.status(200).json({
      success: true,
      count: challenges.length,
      challenges,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Single Challenge
const getChallengeById = async (req, res) => {
  try {
    const challenge = await Challenge.findById(req.params.id);

    if (!challenge) {
      return res.status(404).json({
        success: false,
        message: "Challenge Not Found",
      });
    }

    res.status(200).json({
      success: true,
      challenge,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Challenge
const updateChallenge = async (req, res) => {
  try {
    const challenge = await Challenge.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

    if (!challenge) {
      return res.status(404).json({
        success: false,
        message: "Challenge Not Found",
      });
    }

    res.status(200).json({
      success: true,
      challenge,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Challenge
const deleteChallenge = async (req, res) => {
  try {
    const challenge = await Challenge.findByIdAndDelete(
      req.params.id
    );

    if (!challenge) {
      return res.status(404).json({
        success: false,
        message: "Challenge Not Found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Challenge Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createChallenge,
  getChallenges,
  getChallengeById,
  updateChallenge,
  deleteChallenge,
};