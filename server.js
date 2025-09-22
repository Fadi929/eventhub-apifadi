const express = require("express");
const cors = require("cors");
const eventsRouter = require("./routes/events");

const app = express();
app.use(cors());
app.use(express.json());

// Use events routes
app.use("/api/events", eventsRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
