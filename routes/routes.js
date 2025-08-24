const express = require("express");
const User = require("../model/User");
const router = express.Router();
// Create
router.post("/", async (req, res) => {
    try {
        const user = new User(req.body);
        const saved = await user.save();
        res.json(saved);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Read All
router.get("/", async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Read One
router.get("/:id", async (req, res) => {
    try {
        const users = await User.findById(req.params.id);
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Update
router.put("/:id", async (req, res) => {
    try {
        const users = await User.findByIdAndUpdate(req.params.id, req.body);
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Delete
router.delete("/:id", async (req, res) => {
    try {
        const users = await User.findByIdAndDelete(req.params.id);
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
module.exports = router;
