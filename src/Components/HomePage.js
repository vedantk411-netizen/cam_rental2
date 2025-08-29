import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { useNavigate } from "react-router-dom";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function HomePage() {
  const navigate = useNavigate();

  const revenueData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
    datasets: [
      {
        label: "Revenue (₹)",
        data: [20000, 30000, 25000, 40000, 45000, 50000, 75000],
        backgroundColor: "#0d6efd",
      },
    ],
  };

  return (
    <div className="container-fluid">
      <div className="row min-vh-100">
        {/* Sidebar */}
        <aside className="col-md-2 bg-dark text-white p-3">
          <h2 className="mb-4">CameraRent</h2>
          <ul className="nav flex-column">
            {[
              { label: "Dashboard", path: "/dashboard" },
              { label: "Manage Cameras", path: "/manage" },
              { label: "Add Cameras", path: "/add" },
              { label: "Bookings", path: "/bookings" },
              { label: "Customers", path: "/customers" },
              { label: "Reports", path: "/reports" },
            ].map((item, index) => (
              <li className="nav-item mb-2" key={index}>
                <a
                  className="nav-link text-white"
                  href="#"
                  onClick={() => navigate(item.path)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </aside>

        {/* Main Content */}
        <main className="col-md-10 p-4">
          {/* Stats */}
          <div className="row mb-4">
            {[
              { title: "Total Cameras", value: 120 },
              { title: "Active Rentals", value: 35 },
              { title: "Pending Returns", value: 10, color: "text-warning" },
              { title: "Total Customers", value: 85 },
              { title: "Revenue (This Month)", value: "₹75,000", color: "text-success" },
            ].map((card, i) => (
              <div className="col-md-2 mb-3" key={i}>
                <div className="card text-center">
                  <div className="card-body">
                    <h6 className="card-subtitle mb-2 text-muted">{card.title}</h6>
                    <h4 className={`card-title ${card.color || ""}`}>{card.value}</h4>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="row mb-4">
            {[
              {
                title: "➕ Add New Camera",
                desc: "Quickly add new inventory",
                class: "primary",
                path: "/Add",
              },
              {
                title: "📄 View All Bookings",
                desc: "Manage current & past bookings",
                class: "success",
                path: "/bookings",
              },
              {
                title: "📞 Customer Support",
                desc: "Resolve issues and help users",
                class: "warning",
                path: "/support",
              },
            ].map((card, i) => (
              <div className="col-md-4 mb-3" key={i}>
                <div
                  className={`card bg-${card.class} text-white`}
                  style={{ cursor: "pointer" }}
                  onClick={() => navigate(card.path)}
                >
                  <div className="card-body">
                    <h5 className="card-title">{card.title}</h5>
                    <p className="card-text">{card.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Revenue Chart & Notifications */}
          <div className="row mb-4">
            <div className="col-md-6 mb-3">
              <div className="card">
                <div className="card-body">
                  <h5 className="card-title">Monthly Revenue</h5>
                  <Bar data={revenueData} />
                </div>
              </div>
            </div>

            <div className="col-md-6 mb-3">
              <div className="card">
                <div className="card-body">
                  <h5 className="card-title">Notifications</h5>
                  <ul className="list-group">
                    <li className="list-group-item">📢 5 cameras due for return today</li>
                    <li className="list-group-item">✅ Payment of ₹5,000 received from Neha</li>
                    <li className="list-group-item">📷 New camera added: Sony ZV-E1</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Customers & Top Cameras */}
          <div className="row">
            <div className="col-md-6 mb-3">
              <div className="card">
                <div className="card-body">
                  <h5 className="card-title">Latest Customers</h5>
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Joined</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>Ravi Kumar</td>
                        <td>ravi@example.com</td>
                        <td>29 July</td>
                      </tr>
                      <tr>
                        <td>Neha Sharma</td>
                        <td>neha@example.com</td>
                        <td>28 July</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="col-md-6 mb-3">
              <div className="card">
                <div className="card-body">
                  <h5 className="card-title">Top Rented Cameras</h5>
                  <ul className="list-group">
                    <li className="list-group-item d-flex justify-content-between">
                      <span>Canon EOS 90D</span>
                      <span className="fw-bold">25 Rentals</span>
                    </li>
                    <li className="list-group-item d-flex justify-content-between">
                      <span>Sony A7 III</span>
                      <span className="fw-bold">18 Rentals</span>
                    </li>
                    <li className="list-group-item d-flex justify-content-between">
                      <span>Nikon Z6 II</span>
                      <span className="fw-bold">15 Rentals</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
