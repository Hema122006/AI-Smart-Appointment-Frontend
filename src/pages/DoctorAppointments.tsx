import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

interface Appointment {
    id: number;
    patientName: string;
    doctorName: string;
    appointmentDate: string;
    appointmentTime: string;
    symptoms: string;
    status: string;
}

function DoctorAppointments() {

    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [search, setSearch] = useState("");

    const navigate = useNavigate();

    const token = localStorage.getItem("token");

    useEffect(() => {
        loadAppointments();
    }, []);

    const loadAppointments = async () => {

        try {

            const response = await axios.get(
                "https://ai-smart-appointment-backend-9xol.onrender.com/api/appointments",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setAppointments(response.data);

        } catch (error) {

            alert("Unable to load appointments");

        }

    };

    const updateStatus = async (id: number, status: string) => {

        try {

            await axios.put(
                `https://ai-smart-appointment-backend-9xol.onrender.com/api/appointments/${id}/status?status=${status}`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Status Updated Successfully");

            loadAppointments();

        } catch (error) {

            alert("Unable to update status");

        }

    };

    return (

        <div className="container mt-5">

            <div className="card shadow-lg border-0">

                <div className="card-header bg-primary text-white">

                    <h2>👨‍⚕️ Doctor Appointments</h2>

                </div>

                <div className="card-body">

                    <div className="mb-4">

                        <input
                            type="text"
                            className="form-control"
                            placeholder="🔍 Search Patient Name..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />

                    </div>

                    <table className="table table-hover table-bordered">

                        <thead className="table-primary">

                            <tr>

                                <th>ID</th>
                                <th>Patient</th>
                                <th>Doctor</th>
                                <th>Date</th>
                                <th>Time</th>
                                <th>Symptoms</th>
                                <th>Status</th>
                                <th>Action</th>

                            </tr>

                        </thead>

                        <tbody>

                            {appointments
                                .filter((appointment) =>
                                    appointment.patientName
                                        .toLowerCase()
                                        .includes(search.toLowerCase())
                                )
                                .map((appointment) => (

                                    <tr key={appointment.id}>

                                        <td>{appointment.id}</td>

                                        <td>{appointment.patientName}</td>

                                        <td>{appointment.doctorName}</td>

                                        <td>{appointment.appointmentDate}</td>

                                        <td>{appointment.appointmentTime}</td>

                                        <td>{appointment.symptoms}</td>

                                        <td>

                                            {appointment.status === "PENDING" && (
                                                <span className="badge bg-warning text-dark">
                                                    PENDING
                                                </span>
                                            )}

                                            {appointment.status === "APPROVED" && (
                                                <span className="badge bg-success">
                                                    APPROVED
                                                </span>
                                            )}

                                            {appointment.status === "REJECTED" && (
                                                <span className="badge bg-danger">
                                                    REJECTED
                                                </span>
                                            )}

                                        </td>

                                        <td>

                                            <button
                                                className="btn btn-success btn-sm me-2"
                                                onClick={() =>
                                                    updateStatus(
                                                        appointment.id,
                                                        "APPROVED"
                                                    )
                                                }
                                            >
                                                ✔ Approve
                                            </button>

                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() =>
                                                    updateStatus(
                                                        appointment.id,
                                                        "REJECTED"
                                                    )
                                                }
                                            >
                                                ✖ Reject
                                            </button>

                                        </td>

                                    </tr>

                                ))}

                        </tbody>

                    </table>

                    <div className="text-center mt-4">

                        <button
                            className="btn btn-secondary"
                            onClick={() => navigate("/doctor")}
                        >
                            ← Back to Dashboard
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default DoctorAppointments;