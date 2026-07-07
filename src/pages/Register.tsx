import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "../css/Register.css";

function Register() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("PATIENT");
  const API = import.meta.env.VITE_API_URL;

  const handleRegister = async () => {
    try {
      const response = await axios.post(
          `${API}/api/auth/register`,
        {
          fullName,
          email,
          password,
          role,
        }
      );

      alert(response.data);
    } catch (error: any) {
      alert(error.response?.data || "Registration Failed");
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">

        <h1>🏥 Smart Appointment System</h1>
        <p>Create Your Account</p>

        <input
          type="text"
          placeholder="Full Name"
          onChange={(e) => setFullName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email Address"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <select onChange={(e) => setRole(e.target.value)}>
          <option value="PATIENT">Patient</option>
          <option value="DOCTOR">Doctor</option>
          <option value="ADMIN">Admin</option>
        </select>

        <button onClick={handleRegister}>
          Register
        </button>

        <div className="login-link">
          Already have an account?
          <Link to="/"> Login</Link>
        </div>

      </div>
    </div>
  );
}

export default Register;