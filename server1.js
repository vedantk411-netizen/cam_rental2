const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const cameraRoutes = require('./src/routes/cameraRoutes');
const app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use("/api/cameras", cameraRoutes);

// ✅ MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/camera_rent", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB connected"))
.catch(err => console.log(err));

// const cameraSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   brand: String,
//   price: Number,
//   quantity: Number,
//   description: String,
//   status: String,
// });

// const Camera = mongoose.model("Camera", cameraSchema);

// ✅ Get all cameras
app.get("/api/cameras", async (req, res) => {
  const cameras = await Camera.find();
  res.json(cameras);
});

// ✅ Add camera
app.post("/api/cameras", async (req, res) => {
  const camera = new Camera(req.body);
  await camera.save();
  res.json({ message: "Camera added", camera });
});

// ✅ Update camera
app.put("/api/cameras/:id", async (req, res) => {
  const updated = await Camera.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

// ✅ Delete camera
app.delete("/api/cameras/:id", async (req, res) => {
  await Camera.findByIdAndDelete(req.params.id);
  res.json({ message: "Camera deleted" });
});

app.listen(5000, () => console.log("🚀 Server running on port 5000"));
