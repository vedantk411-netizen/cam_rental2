// server1.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const jwt = require("jsonwebtoken");

// Import routes
const cameraRoutes = require("./src/routes/cameraRoutes");
const messageRoutes = require("./src/routes/messageRoutes");
const authRoutes = require("./routes/auth"); // ✅ fixed to CommonJS

// Import models
// const User = require("./models/User"); // ✅ correct path (adjust if needed)
const User = require("./src/models/User");
const camera = require("./src/models/camera");


// Init app
const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use("/api/cameras", cameraRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/auth", authRoutes); // ✅ unified under /api/auth

// ✅ MongoDB connection
mongoose
  .connect("mongodb://127.0.0.1:27017/camera_rent", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

// ✅ Camera schema (if not using external model)
const cameraSchema = new mongoose.Schema({
  name: { type: String, required: true },
  brand: String,
  price: Number,
  quantity: Number,
  description: String,
  status: String,
});

// const Camera = mongoose.model("Camera", cameraSchema);

// ✅ Get all cameras
app.get("/api/cameras", async (req, res) => {
  try {
    const cameras = await Camera.find();
    res.json(cameras);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch cameras" });
  }
});

// ✅ Add camera
app.post("/api/cameras", async (req, res) => {
  try {
    const camera = new Camera(req.body);
    await camera.save();
    res.json({ message: "Camera added", camera });
  } catch (err) {
    res.status(500).json({ error: "Failed to add camera" });
  }
});

// ✅ Update camera
app.put("/api/cameras/:id", async (req, res) => {
  try {
    const updated = await Camera.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: "Failed to update camera" });
  }
});

// ✅ Delete camera
app.delete("/api/cameras/:id", async (req, res) => {
  try {
    await Camera.findByIdAndDelete(req.params.id);
    res.json({ message: "Camera deleted" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete camera" });
  }
});

// ✅ Start server
app.listen(5000, () => console.log("🚀 Server running on port 5000"));







// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// const cameraRoutes = require('./src/routes/cameraRoutes');
// const messageRoutes = require("./src/routes/messageRoutes");
// import authRoutes from "./routes/auth.js";
// const app = express();
// const router = express.Router();
// const jwt = require("jsonwebtoken");
// const User = require("../models/User"); // mongoose model

// // Middleware
// app.use(express.json());
// app.use(cors());
// app.use("/api/cameras", cameraRoutes);
// app.use("/api/messages", messageRoutes);
// app.use("/auth", authRoutes);

// // ✅ MongoDB connection
// mongoose.connect("mongodb://127.0.0.1:27017/camera_rent", {
//   useNewUrlParser: true,
//   useUnifiedTopology: true,
// })
// .then(() => console.log("✅ MongoDB connected"))
// .catch(err => console.log(err));

// // const cameraSchema = new mongoose.Schema({
// //   name: { type: String, required: true },
// //   brand: String,
// //   price: Number,
// //   quantity: Number,
// //   description: String,
// //   status: String,
// // });

// // const Camera = mongoose.model("Camera", cameraSchema);

// // ✅ Get all cameras
// app.get("/api/cameras", async (req, res) => {
//   const cameras = await Camera.find();
//   res.json(cameras);
// });

// // ✅ Add camera
// app.post("/api/cameras", async (req, res) => {
//   const camera = new Camera(req.body);
//   await camera.save();
//   res.json({ message: "Camera added", camera });
// });

// // ✅ Update camera
// app.put("/api/cameras/:id", async (req, res) => {
//   const updated = await Camera.findByIdAndUpdate(req.params.id, req.body, { new: true });
//   res.json(updated);
// });

// // ✅ Delete camera
// app.delete("/api/cameras/:id", async (req, res) => {
//   await Camera.findByIdAndDelete(req.params.id);
//   res.json({ message: "Camera deleted" });
// });




// app.listen(5000, () => console.log("🚀 Server running on port 5000"));
