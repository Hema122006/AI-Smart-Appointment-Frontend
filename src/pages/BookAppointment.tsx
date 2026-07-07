import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function BookAppointment() {

    const navigate = useNavigate();

    const [patientName, setPatientName] = useState("");
    const [doctorName, setDoctorName] = useState("");
    const [appointmentDate, setAppointmentDate] = useState("");
    const [appointmentTime, setAppointmentTime] = useState("");
    const [symptoms, setSymptoms] = useState("");

    const bookAppointment = async () => {

        const token = localStorage.getItem("token");

        try {

            await axios.post(
                "https://ai-smart-appointment-backend-9xol.onrender.com/api/appointments/book",
                {
                    patientName,
                    doctorName,
                    appointmentDate,
                    appointmentTime,
                    symptoms
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("✅ Appointment Booked Successfully!");

            navigate("/patient");

        } catch (error: any) {

            alert(error.response?.data || "Booking Failed");

        }

    };

    return (

        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-8">

                    <div className="card shadow-lg border-0 rounded-4">

                        <div className="card-header bg-primary text-white text-center rounded-top-4">

                            <h2>🏥 Book Appointment</h2>

                        </div>

                        <div className="card-body p-4">

                            <div className="mb-3">

                                <label className="form-label fw-bold">

                                    Patient Name

                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter Patient Name"
                                    value={patientName}
                                    onChange={(e) => setPatientName(e.target.value)}
                                />

                            </div>

                            <div className="mb-3">

                                <label className="form-label fw-bold">

                                    Doctor Name

                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter Doctor Name"
                                    value={doctorName}
                                    onChange={(e) => setDoctorName(e.target.value)}
                                />

                            </div>

                            <div className="row">

                                <div className="col-md-6 mb-3">

                                    <label className="form-label fw-bold">

                                        Appointment Date

                                    </label>

                                    <input
                                        type="date"
                                        className="form-control"
                                        value={appointmentDate}
                                        onChange={(e) => setAppointmentDate(e.target.value)}
                                    />

                                </div>

                                <div className="col-md-6 mb-3">

                                    <label className="form-label fw-bold">

                                        Appointment Time

                                    </label>

                                    <input
                                        type="time"
                                        className="form-control"
                                        value={appointmentTime}
                                        onChange={(e) => setAppointmentTime(e.target.value)}
                                    />

                                </div>

                            </div>

                            <div className="mb-4">

                                <label className="form-label fw-bold">

                                    Symptoms

                                </label>

                                <textarea
                                    className="form-control"
                                    rows={4}
                                    placeholder="Describe your symptoms..."
                                    value={symptoms}
                                    onChange={(e) => setSymptoms(e.target.value)}
                                />

                            </div>

                            <div className="text-center">

                                <button
                                    className="btn btn-primary btn-lg px-5"
                                    onClick={bookAppointment}
                                >
                                    📅 Book Appointment
                                </button>

                                <button
                                    className="btn btn-secondary btn-lg px-5 ms-3"
                                    onClick={() => navigate("/patient")}
                                >
                                    Back
                                </button>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default BookAppointment;