import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/cognix")
    .then(() => console.log("MongoDB connected"))
    .catch((err) => console.log(err));

// Incident schema (store CSV rows)
const incidentSchema = new mongoose.Schema({}, { strict: false });
const Incident = mongoose.model("Incident", incidentSchema);

// API endpoint to save CSV
app.post("/api/incidents", async (req, res) => {
    try {
        const { data } = req.body;
        const inserted = await Incident.insertMany(data);
        res.json({ message: "Data saved successfully", count: inserted.length });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});

// GET all incidents
app.get("/api/incidents", async (req, res) => {
    try {
        const incidents = await Incident.find(); // get all rows
        res.json(incidents);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));


