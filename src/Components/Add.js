// import React from "react";

// const AddCamera = () => {
//   return (
//     <div className="d-flex min-vh-100 bg-light">
//       {/* Sidebar */}
//      <div className="d-flex min-vh-100 bg-light">
//       {/* Sidebar */}
//       <aside className="bg-dark text-white p-3" style={{ width: "250px" }}>
//         <h2 className="fw-bold mb-4">CameraRent</h2>
//         <nav>
//           <ul className="nav flex-column">
//             <li className="nav-item mb-2">
//               <a href="/dashboard" className="nav-link text-white">
//                 Dashboard
//               </a>
//             </li>
//             <li className="nav-item mb-2">
//               <a href="/manage" className="nav-link text-white">
//                 Manage Cameras
//               </a>
//             </li>
//             <li className="nav-item mb-2">
//               <a href="/add-camera" className="nav-link bg-secondary rounded text-white">
//                 Add Camera
//               </a>
//             </li>
//             <li className="nav-item mb-2">
//               <a href="#" className="nav-link text-white">
//                 Bookings
//               </a>
//             </li>
//             <li className="nav-item mb-2">
//               <a href="#" className="nav-link text-white">
//                 Customers
//               </a>
//             </li>
//             <li className="nav-item mb-2">
//               <a href="#" className="nav-link text-white">
//                 Reports
//               </a>
//             </li>
//           </ul>
//         </nav>
//       </aside>

//       {/* Main Content */}
//       <main className="flex-grow-1 p-4">
        

      
//       </main>
//     </div>

//       {/* Main Content */}
//       <main className="flex-grow-1 p-4">
//         <h1 className="mb-4">➕ Add New Camera</h1>

//         <div className="card p-4 shadow-sm">
//           <form
//             onSubmit={(e) => {
//               e.preventDefault();
//               alert("Camera added successfully!");
//             }}
//           >
//             {/* Camera Name */}
//             <div className="mb-3">
//               <label className="form-label">Camera Name</label>
//               <input
//                 type="text"
//                 name="cameraName"
//                 className="form-control"
//                 placeholder="Enter camera name"
//                 required
//               />
//             </div>

//             {/* Brand */}
//             <div className="mb-3">
//               <label className="form-label">Brand</label>
//               <input
//                 type="text"
//                 name="brand"
//                 className="form-control"
//                 placeholder="e.g., Canon, Sony"
//                 required
//               />
//             </div>

//             {/* Price */}
//             <div className="mb-3">
//               <label className="form-label">Price Per Day (₹)</label>
//               <input
//                 type="number"
//                 name="price"
//                 className="form-control"
//                 placeholder="e.g., 1000"
//                 required
//               />
//             </div>

//             {/* Quantity */}
//             <div className="mb-3">
//               <label className="form-label">Quantity Available</label>
//               <input
//                 type="number"
//                 name="quantity"
//                 className="form-control"
//                 placeholder="e.g., 5"
//                 required
//               />
//             </div>

//             {/* Image Upload */}
//             <div className="mb-3">
//               <label className="form-label">Upload Camera Image</label>
//               <input
//                 type="file"
//                 name="cameraImage"
//                 accept="image/*"
//                 className="form-control"
//               />
//             </div>

//             {/* Description */}
//             <div className="mb-3">
//               <label className="form-label">Description</label>
//               <textarea
//                 name="description"
//                 rows="4"
//                 className="form-control"
//                 placeholder="Enter camera details"
//               ></textarea>
//             </div>

//             {/* Status */}
//             <div className="mb-4">
//               <label className="form-label">Status</label>
//               <select name="status" className="form-select">
//                 <option value="available">Available</option>
//                 <option value="unavailable">Unavailable</option>
//               </select>
//             </div>

//             {/* Buttons */}
//             <div className="d-flex gap-3">
//               <button type="submit" className="btn btn-primary">
//                 Save Camera
//               </button>
//               <a href="/Home" className="btn btn-secondary">
//                 Cancel
//               </a>
//             </div>
//           </form>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default AddCamera;
import React, { useState } from "react";
import axios from "axios";

const AddCamera = () => {
  const [formData, setFormData] = useState({
  name: "",
  brand: "",
  price: "",
  quantity: "2",
  description: "",
  status: "available",
});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const payload = {
      ...formData,
      price: Number(formData.price),
      quantity: Number(formData.quantity),
    };

    const res = await axios.post("http://localhost:5000/api/cameras", payload);
    alert(res.data.message);

    setFormData({
      name: "",
      brand: "",
      price: "",
      quantity: "",
      description: "",
      status: "available",
    });
  } catch (err) {
    alert("Error adding camera: " + err.message);
  }
};

  return (
    <div className="d-flex min-vh-100 bg-light">
      {/* Sidebar */}
      <aside className="bg-dark text-white p-3" style={{ width: "250px" }}>
        <h2 className="fw-bold mb-4">CameraRent</h2>
        {/* Sidebar nav items... */}
      </aside>

      {/* Main Content */}
      <main className="flex-grow-1 p-4">
        <h1 className="mb-4">➕ Add New Camera</h1>

        <div className="card p-4 shadow-sm">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Camera Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Brand</label>
              <input
                type="text"
                name="brand"
                value={formData.brand}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Price Per Day (₹)</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Quantity Available</label>
              <input
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="4"
                className="form-control"
              ></textarea>
            </div>
            <div className="mb-4">
              <label className="form-label">Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="form-select"
              >
                <option value="available">Available</option>
                <option value="unavailable">Unavailable</option>
              </select>
            </div>
            <div className="d-flex gap-3">
              <button type="submit" className="btn btn-primary">
                Save Camera
              </button>
              <a href="/Home" className="btn btn-secondary">
                Cancel
              </a>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default AddCamera;
