const express = require("express");
const fs = require("fs-extra");
const path = require("path");

const router = express.Router();
const eventsFile = path.join(__dirname, "../data/events.json");

// Make sure file exists
fs.ensureFileSync(eventsFile);
if (!fs.existsSync(eventsFile)) {
  fs.writeJsonSync(eventsFile, []);
}

// Helper: read events
const readEvents = async () => {
  try {
    return await fs.readJson(eventsFile);
  } catch (err) {
    return [];
  }
};

// Helper: write events
const writeEvents = async (events) => {
  try {
    await fs.writeJson(eventsFile, events, { spaces: 2 });
  } catch (err) {
    throw new Error("Error writing to events.json");
  }
};

// ✅ POST /api/events - create event
router.post("/", async (req, res) => {
  const { title, description, date, location, maxAttendees } = req.body;

  if (!title || !date || !location || !maxAttendees) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  if (!Number.isInteger(maxAttendees) || maxAttendees <= 0) {
    return res.status(400).json({ error: "maxAttendees must be a positive integer" });
  }

  const newEvent = {
    eventId: "EVT-" + Date.now(),
    title,
    description: description || "",
    date,
    location,
    maxAttendees,
    currentAttendees: 0,
    status: "upcoming",
  };

  try {
    const events = await readEvents();
    events.push(newEvent);
    await writeEvents(events);
    res.status(201).json(newEvent);
  } catch (err) {
    res.status(500).json({ error: "Failed to create event" });
  }
});

// ✅ GET /api/events - list all events
router.get("/", async (req, res) => {
  try {
    const events = await readEvents();
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: "Failed to read events" });
  }
});

module.exports = router;
