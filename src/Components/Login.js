import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });

      if (res.data.success) {
        // Save user in localStorage
        localStorage.setItem("user", JSON.stringify(res.data.user));
        localStorage.setItem("token", res.data.token);

        // Redirect based on role
        switch (res.data.user.role) {
          case "admin":
            navigate("/admin");
            break;
          case "photographer":
            navigate("/photographer");
            break;
          case "customer":
            navigate("/customer");
            break;
          default:
            navigate("/");
        }
      } else {
        setError(res.data.message || "Invalid credentials");
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow-lg p-4" style={{ width: "400px" }}>
        <h3 className="text-center mb-3">Login</h3>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label>Email</label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label>Password</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button className="btn btn-primary w-100" type="submit">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;






// import React, { useState, useContext } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import { AuthContext } from "../context/AuthContext";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const { login } = useContext(AuthContext);
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const res = await axios.post("http://localhost:5000/auth/login", { email, password });
//       login(res.data);

//       if (res.data.role === "admin") navigate("/admin");
//       else if (res.data.role === "photographer") navigate("/photographer");
//       else navigate("/customer");
//     } catch (err) {
//       alert(err.response.data.message || "Login failed");
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required />
//       <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" required />
//       <button type="submit">Login</button>
//     </form>
//   );
// }






// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import './Login.css';
// import { auth, provider } from './firebase';
// import { signInWithPopup } from 'firebase/auth';

// // Hardcoded users (You can later move this to a database or env file)
// const users = [
//   {
//     email: 'admin@gmail.com',
//     password: 'admin123',
//     role: 'admin',
//   },
//   {
//     email: 'vedant@gmail.com',
//     password: 'vedant1',
//     role: 'photographer',
//   },
//   {
//     email: 'customer@example.com',
//     password: 'customer123',
//     role: 'customer',
//   },
// ];

// export default function Login() {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [role, setRole] = useState('customer');
//   const navigate = useNavigate();

//   const handleLogin = (e) => {
//     e.preventDefault();

//     const foundUser = users.find(
//       (user) =>
//         user.email === email &&
//         user.password === password &&
//         user.role === role
//     );

//     if (foundUser) {
//       alert('Login successful');

//       // Redirect based on role
//       if (role === 'admin') navigate('/HomePge');
//       else if (role === 'photographer') navigate('/photographer');
//       else navigate('/admin');
//     } else {
//       alert('Invalid email, password, or role');
//     }
//   };

//   const handleGoogleLogin = async () => {
//     try {
//       const result = await signInWithPopup(auth, provider);
//       const user = result.user;
//       console.log('Google Sign-In User:', user);
//       alert('Login with Google successful!');
//       navigate('/home');
//     } catch (error) {
//       console.error('Google Sign-In Error:', error);
//       alert('Google Sign-In Failed');
//     }
//   };

//   return (
//     <div className="container mt-5">
//       <section className="vh-100">
//         <div className="container-fluid h-custom">
//           <div className="row d-flex justify-content-center align-items-center h-100">
//             <div className="col-md-9 col-lg-6 col-xl-5">
//               <img
//                 src="/undraw_camera_jfaj.png"
//                 className="img-fluid"
//                 alt="Login Visual"
//               />
//             </div>

//             <div className="col-md-8 col-lg-6 col-xl-4 offset-xl-1">
//               <form onSubmit={handleLogin}>
//                 <div className="d-flex flex-row align-items-center justify-content-center justify-content-lg-start mb-3">
//                   <p className="lead fw-normal mb-0 me-3">Sign in with</p>
//                   <button
//                     type="button"
//                     className="btn btn-danger mx-1"
//                     onClick={handleGoogleLogin}
//                   >
//                     <i className="fab fa-google me-2"></i> Google
//                   </button>
//                 </div>

//                 <div className="divider d-flex align-items-center my-4">
//                   <p className="text-center fw-bold mx-3 mb-0">Or</p>
//                 </div>

//                 <div className="form-outline mb-4">
//                   <input
//                     type="email"
//                     className="form-control form-control-lg"
//                     placeholder="Enter a valid email address"
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     required
//                   />
//                   <label className="form-label">Email address</label>
//                 </div>

//                 <div className="form-outline mb-3">
//                   <input
//                     type="password"
//                     className="form-control form-control-lg"
//                     placeholder="Enter password"
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     required
//                   />
//                   <label className="form-label">Password</label>
//                 </div>

//                 <div className="form-outline mb-3">
//                   <label className="form-label">Role</label>
//                   <select
//                     className="form-select"
//                     value={role}
//                     onChange={(e) => setRole(e.target.value)}
//                   >
//                     <option value="customer">Customer</option>
//                     <option value="photographer">Photographer</option>
//                     <option value="admin">Admin</option>
//                   </select>
//                 </div>

//                 <div className="d-flex justify-content-between align-items-center">
//                   <div className="form-check mb-0">
//                     <input
//                       className="form-check-input me-2"
//                       type="checkbox"
//                       id="rememberMe"
//                     />
//                     <label className="form-check-label" htmlFor="rememberMe">
//                       Remember me
//                     </label>
//                   </div>
//                   <a href="#!" className="text-body">
//                     Forgot password?
//                   </a>
//                 </div>

//                 <div className="text-center text-lg-start mt-4 pt-2">
//                   <button
//                     type="submit"
//                     className="btn btn-primary btn-lg"
//                     style={{ paddingLeft: '2.5rem', paddingRight: '2.5rem' }}
//                   >
//                     Login
//                   </button>
//                   <p className="small fw-bold mt-2 pt-1 mb-0">
//                     Don't have an account?{' '}
//                     <a href="#!" className="link-danger">
//                       Register
//                     </a>
//                   </p>
//                 </div>
//               </form>
//             </div>
//           </div>
//         </div>

//         <div className="d-flex flex-column flex-md-row text-center text-md-start justify-content-between py-4 px-4 px-xl-5 bg-primary">
//           <div className="text-white mb-3 mb-md-0">
//             © 2025 CameraRentals. All rights reserved.
//           </div>
//           <div>
//             <a href="#!" className="text-white me-4">
//               <i className="fab fa-facebook-f"></i>
//             </a>
//             <a href="#!" className="text-white me-4">
//               <i className="fab fa-twitter"></i>
//             </a>
//             <a href="#!" className="text-white me-4">
//               <i className="fab fa-google"></i>
//             </a>
//             <a href="#!" className="text-white">
//               <i className="fab fa-linkedin-in"></i>
//             </a>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }
