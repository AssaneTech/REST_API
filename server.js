// Import dependencies
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

// Import User model
const User = require("./models/User");

// Load environment variables
dotenv.config({ path: "./config/.env" });

// Initialize Express app
const app = express();

// Middleware to parse JSON
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("MongoDB connected successfully"))
.catch(err => console.log(err));

// PORT
const PORT = process.env.PORT || 5000;


// GET: Return all users
app.get("/users", async (req, res) => {
    try {
        const users = await User.find(); // Fetch all users
        res.status(200).json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST: Add a new user to the database
app.post("/users", async (req, res) => {
    try {
        const newUser = new User(req.body); // Create new user from request body
        const savedUser = await newUser.save(); // Save to DB
        res.status(201).json(savedUser);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// PUT: Edit a user by ID
app.put("/users/:id", async (req, res) => {
    try {
        const updatedUser = await User.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true } // Return the updated user
        );
        res.status(200).json(updatedUser);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE: Remove a user by ID
app.delete("/users/:id", async (req, res) => {
    try {
        await User.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: "User deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
