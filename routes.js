const express = require("express");
const router = express.Router();

// Success route
router.get("/success", (req, res) => {
  res.json({
    success: true,
    message: "Everything is working fine"
  });
});

// Error route
router.get("/error", (req, res) => {
  throw new Error("This is a manual error");
});

// Async error example
router.get("/async-error", async (req, res, next) => {
  try {
    throw new Error("Async route failed");
  } catch (err) {
    next(err);
  }
});

module.exports = router;