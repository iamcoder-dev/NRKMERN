import express from "express";
import Property from "../models/Property.js";

const router = express.Router();

// GET all properties (with optional filters)
router.get("/", async (req, res) => {
  const { location, price } = req.query;
  const query = {};
  if (location) query.location = { $regex: location, $options: "i" };
  if (price) query.price = { $lte: Number(price) };
  const properties = await Property.find(query).sort({ createdAt: -1 });
  res.json(properties);
});

// GET single property
router.get("/:id", async (req, res) => {
  const property = await Property.findById(req.params.id);
  if (!property) return res.status(404).json({ message: "Not found" });
  res.json(property);
});

// POST new property
router.post("/", async (req, res) => {
  const property = new Property(req.body);
  const saved = await property.save();
  res.status(201).json(saved);
});

// DELETE property
router.delete("/:id", async (req, res) => {
  const deleted = await Property.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ message: "Not found" });
  res.json({ message: "Deleted" });
});

export default router;
