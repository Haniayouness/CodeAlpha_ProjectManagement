const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Database Connection
mongoose.connect("mongodb://127.0.0.1:2017/projectDB")
    .then(() => console.log("✅ Connected to MongoDB..."))
    .catch((err) => console.error("❌ Could not connect to MongoDB:", err));


app.use("/auth", require("./routes/auth"));
app.use("/projects", require("./routes/project"));

// Start Server
const PORT = 5000;
app.listen(PORT, () => {
    console.log(🚀 Server running on http://localhost:${PORT});
});