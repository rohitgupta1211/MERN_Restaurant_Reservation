const express = require("express");
const router = express.Router();
const Reservation = require("../models/Reservation");

// Add reservation
router.post("/", async (req, res) => {
  try {
    const newRes = new Reservation(req.body);
    await newRes.save();
    res.json({ message: "Reservation Added", data: newRes });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all reservations
router.get("/", async (req, res) => {
  try {
    const allRes = await Reservation.find();
    res.json(allRes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update Reservation
router.put("/:id", async (req, res) => {
  try {
    const updated = await Reservation.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete Reservation
router.delete("/:id", async (req, res) => {
  try {
    await Reservation.findByIdAndDelete(req.params.id);
    res.json({ message: "Reservation deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update a reservation by ID
router.put("/:id", async (req, res) => {
  try {
    const reservation = await Reservation.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(reservation);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
