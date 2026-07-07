import { useNavigate } from "react-router-dom";

function DoctorDashboard() {

    const navigate = useNavigate();

    const handleLogout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("role");
        localStorage.removeItem("patientName");

        navigate("/");

    };

    return (

        <div className="container mt-5">

            <div className="text-center mb-5">

                <h1 className="fw-bold text-primary">
                    👨‍⚕️ Doctor Dashboard
                </h1>

                <p className="text-muted">
                    Welcome to Smart Appointment System
                </p>

            </div>

            <div className="row g-4">

                <div className="col-md-4">

                    <div className="card shadow border-0">

                        <div className="card-body text-center">

                            <h1>📅</h1>

                            <h4>Appointments</h4>

                            <p className="text-muted">
                                View today's appointments
                            </p>

                            <button
                                className="btn btn-primary"
                                onClick={() => navigate("/doctor-appointments")}
                            >
                                Open
                            </button>

                        </div>

                    </div>

                </div>

                <div className="col-md-4">

                    <div className="card shadow border-0">

                        <div className="card-body text-center">

                            <h1>👨‍⚕️</h1>

                            <h4>Patients</h4>

                            <p className="text-muted">
                                View patient records
                            </p>

                            <button
                                className="btn btn-success"
                                onClick={() => navigate("/doctor-appointments")}
                            >
                                Open
                            </button>

                        </div>

                    </div>

                </div>

                <div className="col-md-4">

                    <div className="card shadow border-0">

                        <div className="card-body text-center">

                            <h1>💊</h1>

                            <h4>Prescription</h4>

                            <p className="text-muted">
                                Generate prescription
                            </p>

                            <button
                                className="btn btn-warning"
                                onClick={() => navigate("/prescription")}
                            >
                                Open
                            </button>

                        </div>

                    </div>

                </div>

            </div>

            <div className="text-center mt-5">

                <button
                    className="btn btn-outline-danger btn-lg"
                    onClick={handleLogout}
                >
                    Logout
                </button>

            </div>

        </div>

    );

}

export default DoctorDashboard;