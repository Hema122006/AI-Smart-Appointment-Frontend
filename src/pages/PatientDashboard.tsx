import { useNavigate } from "react-router-dom";

function PatientDashboard() {

    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        navigate("/");
    };

    return (

        <div className="container py-5">

            {/* Header */}

            <div className="text-center mb-5">

                <h1 className="fw-bold text-primary">
                    🏥 Patient Dashboard
                </h1>

                <p className="text-muted">
                    Welcome to Smart Appointment System
                </p>

            </div>

            {/* Dashboard Cards */}

            <div className="row g-4">

                {/* Book Appointment */}

                <div className="col-md-6">

                    <div className="card shadow border-0 rounded-4 h-100">

                        <div className="card-body text-center p-5">

                            <i className="bi bi-calendar-plus display-3 text-primary"></i>

                            <h4 className="mt-4">
                                Book Appointment
                            </h4>

                            <p className="text-muted">
                                Schedule an appointment with a doctor.
                            </p>

                            <button
                                className="btn btn-primary"
                                onClick={() => navigate("/book-appointment")}
                            >
                                Open
                            </button>

                        </div>

                    </div>

                </div>

                {/* My Appointments */}

                <div className="col-md-6">

                    <div className="card shadow border-0 rounded-4 h-100">

                        <div className="card-body text-center p-5">

                            <i className="bi bi-list-check display-3 text-success"></i>

                            <h4 className="mt-4">
                                My Appointments
                            </h4>

                            <p className="text-muted">
                                View all your appointments.
                            </p>

                            <button
                                className="btn btn-success"
                                onClick={() => navigate("/my-appointments")}
                            >
                                Open
                            </button>

                        </div>

                    </div>

                </div>

                {/* Medical History */}

                <div className="col-md-6">

                    <div className="card shadow border-0 rounded-4 h-100">

                        <div className="card-body text-center p-5">

                            <i className="bi bi-heart-pulse display-3 text-danger"></i>

                            <h4 className="mt-4">
                                Medical History
                            </h4>

                            <p className="text-muted">
                                Check your previous medical records.
                            </p>

                            <button
                                className="btn btn-danger"
                                onClick={() => navigate("/medical-history")}
                            >
                                Open
                            </button>

                        </div>

                    </div>

                </div>

                {/* AI Symptom Checker */}

                <div className="col-md-6">

                    <div className="card shadow border-0 rounded-4 h-100">

                        <div className="card-body text-center p-5">

                            <i className="bi bi-robot display-3 text-warning"></i>

                            <h4 className="mt-4">
                                AI Symptom Checker
                            </h4>

                            <p className="text-muted">
                                Analyze symptoms using AI.
                            </p>

                            <button
                                className="btn btn-warning"
                                onClick={() => navigate("/ai-symptom-checker")}
                            >
                                Open
                            </button>

                        </div>

                    </div>

                </div>

            </div>

            {/* Logout */}

            <div className="text-center mt-5">

                <button
                    className="btn btn-outline-danger btn-lg"
                    onClick={handleLogout}
                >
                    <i className="bi bi-box-arrow-right"></i>
                    {" "}Logout
                </button>

            </div>

        </div>

    );
}

export default PatientDashboard;