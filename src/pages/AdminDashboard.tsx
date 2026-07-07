import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

interface DashboardStats {
    totalAppointments: number;
    pendingAppointments: number;
    approvedAppointments: number;
    rejectedAppointments: number;
}

function AdminDashboard() {

    const navigate = useNavigate();

    const [stats, setStats] = useState<DashboardStats>({
        totalAppointments: 0,
        pendingAppointments: 0,
        approvedAppointments: 0,
        rejectedAppointments: 0
    });

    const token = localStorage.getItem("token");

    useEffect(() => {
        loadStats();
    }, []);

    const loadStats = async () => {

        try {

            const response = await axios.get(
                "https://ai-smart-appointment-backend-9xol.onrender.com/api/appointments/dashboard-stats",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setStats(response.data);

        } catch (error) {

            alert("Unable to load dashboard");

        }

    };

    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("role");
        localStorage.removeItem("patientName");

        navigate("/");

    };

    return (

        <div className="container mt-5">

            <div className="text-center mb-5">

                <h1 className="text-primary fw-bold">
                    👨‍💼 Admin Dashboard
                </h1>

                <p className="text-muted">
                    Smart Appointment Management System
                </p>

            </div>

            <div className="row g-4">

                <div className="col-md-3">

                    <div className="card shadow text-center border-0">

                        <div className="card-body">

                            <h1>📅</h1>

                            <h5>Total Appointments</h5>

                            <h2 className="text-primary">

                                {stats.totalAppointments}

                            </h2>

                        </div>

                    </div>

                </div>

                <div className="col-md-3">

                    <div className="card shadow text-center border-0">

                        <div className="card-body">

                            <h1>⏳</h1>

                            <h5>Pending</h5>

                            <h2 className="text-warning">

                                {stats.pendingAppointments}

                            </h2>

                        </div>

                    </div>

                </div>

                <div className="col-md-3">

                    <div className="card shadow text-center border-0">

                        <div className="card-body">

                            <h1>✅</h1>

                            <h5>Approved</h5>

                            <h2 className="text-success">

                                {stats.approvedAppointments}

                            </h2>

                        </div>

                    </div>

                </div>

                <div className="col-md-3">

                    <div className="card shadow text-center border-0">

                        <div className="card-body">

                            <h1>❌</h1>

                            <h5>Rejected</h5>

                            <h2 className="text-danger">

                                {stats.rejectedAppointments}

                            </h2>

                        </div>

                    </div>

                </div>

            </div>

            <div className="text-center mt-5">

                <button
                    className="btn btn-primary btn-lg me-3"
                    onClick={() => navigate("/admin-appointments")}
                >
                    📋 Manage Appointments
                </button>

                <button
                    className="btn btn-outline-danger btn-lg"
                    onClick={logout}
                >
                    🚪 Logout
                </button>

            </div>

        </div>

    );

}

export default AdminDashboard;