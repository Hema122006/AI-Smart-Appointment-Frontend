import { Link } from "react-router-dom";

function Sidebar() {

    const role = localStorage.getItem("role");

    return (

        <div
            className="bg-dark text-white p-3"
            style={{
                width: "250px",
                minHeight: "100vh"
            }}
        >

            <h3 className="text-center mb-4">
                🏥
            </h3>

            {role === "PATIENT" && (

                <>

                    <Link
                        className="btn btn-dark w-100 mb-2"
                        to="/patient"
                    >
                        Dashboard
                    </Link>

                    <Link
                        className="btn btn-dark w-100 mb-2"
                        to="/book-appointment"
                    >
                        Book Appointment
                    </Link>

                    <Link
                        className="btn btn-dark w-100 mb-2"
                        to="/my-appointments"
                    >
                        My Appointments
                    </Link>

                    <Link
                        className="btn btn-dark w-100 mb-2"
                        to="/medical-history"
                    >
                        Medical History
                    </Link>

                    <Link
                        className="btn btn-dark w-100"
                        to="/ai-symptom-checker"
                    >
                        AI Symptom Checker
                    </Link>

                </>

            )}

            {role === "DOCTOR" && (

                <>

                    <Link
                        className="btn btn-dark w-100 mb-2"
                        to="/doctor"
                    >
                        Dashboard
                    </Link>

                    <Link
                        className="btn btn-dark w-100"
                        to="/doctor-appointments"
                    >
                        Appointments
                    </Link>

                </>

            )}

            {role === "ADMIN" && (

                <>

                    <Link
                        className="btn btn-dark w-100 mb-2"
                        to="/admin"
                    >
                        Dashboard
                    </Link>

                    <Link
                        className="btn btn-dark w-100"
                        to="/admin-appointments"
                    >
                        Manage Appointments
                    </Link>

                </>

            )}

        </div>

    );

}

export default Sidebar;