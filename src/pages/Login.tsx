import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "../css/Login.css";
const API = import.meta.env.VITE_API_URL;

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {

        try {

            const response = await axios.post(
                `${API}/api/auth/login`,
                {
                    email,
                    password
                }
            );

            localStorage.setItem("token", response.data.token);
            localStorage.setItem("role", response.data.role);
            localStorage.setItem("patientName", response.data.name);

            alert("Login Successful!");

            if (response.data.role === "PATIENT") {
                navigate("/patient");
            } else if (response.data.role === "DOCTOR") {
                navigate("/doctor");
            } else if (response.data.role === "ADMIN") {
                navigate("/admin");
            }

        } catch (error: any) {
            alert(error.response?.data || "Login Failed");
        }

    };

    return (

        <div className="login-page">

            <div className="login-card shadow-lg">

                <div className="text-center mb-4">

                    <h1 className="display-6 fw-bold text-primary">
                        🏥 Smart Appointment System
                    </h1>

                    <p className="text-muted">
                        Welcome Back
                    </p>

                </div>

                <div className="mb-3">

                    <label className="form-label">
                        Email
                    </label>

                    <input
                        type="email"
                        className="form-control"
                        placeholder="Enter Email"
                        onChange={(e) => setEmail(e.target.value)}
                    />

                </div>

                <div className="mb-4">

                    <label className="form-label">
                        Password
                    </label>

                    <input
                        type="password"
                        className="form-control"
                        placeholder="Enter Password"
                        onChange={(e) => setPassword(e.target.value)}
                    />

                </div>

                <button
                    className="btn btn-primary w-100"
                    onClick={handleLogin}
                >
                    Login
                </button>

                <div className="text-center mt-4">

                    Don't have an account?

                    <Link
                        to="/register"
                        className="ms-2"
                    >
                        Register
                    </Link>

                </div>

            </div>

        </div>

    );
}

export default Login;