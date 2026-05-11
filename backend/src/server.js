const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("Visitor Pass Management API Running");
});

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/visitors", require("./routes/visitorRoutes"));
app.use("/api/appointments", require("./routes/appointmentRoutes"));
app.use("/api/passes", require("./routes/passRoutes"));
app.use("/api/checklogs", require("./routes/checkLogRoutes"));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});