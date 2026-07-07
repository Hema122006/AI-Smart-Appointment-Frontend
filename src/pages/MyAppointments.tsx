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

function MyAppointments() {

    const [appointments, setAppointments] = useState<Appointment[]>([]);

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

            const patientName = localStorage.getItem("patientName");

            const myAppointments = response.data.filter(
                (a: Appointment) => a.patientName === patientName
            );

            setAppointments(myAppointments);

        } catch (error) {

            alert("Unable to load appointments");

        }

    };

    const cancelAppointment = async (id: number) => {

        if (!window.confirm("Cancel this appointment?")) return;

        try {

            await axios.delete(
                `https://ai-smart-appointment-backend-9xol.onrender.com/api/appointments/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Appointment Cancelled Successfully");

            loadAppointments();

        } catch (error) {

            alert("Unable to cancel appointment");

        }

    };

    return (

        <div className="container mt-5">

            <div className="card shadow-lg border-0">

                <div className="card-header bg-success text-white">

                    <h2>📋 My Appointments</h2>

                </div>

                <div className="card-body">

                    <table className="table table-hover table-bordered align-middle">

                        <thead className="table-primary">

                        <tr>

                            <th>ID</th>
                            <th>Doctor</th>
                            <th>Date</th>
                            <th>Time</th>
                            <th>Symptoms</th>
                            <th>Status</th>
                            <th>Action</th>

                        </tr>

                        </thead>

                        <tbody>

                        {appointments.map((appointment) => (

                            <tr key={appointment.id}>

                                <td>{appointment.id}</td>

                                <td>{appointment.doctorName}</td>

                                <td>{appointment.appointmentDate}</td>

                                <td>{appointment.appointmentTime}</td>

                                <td>{appointment.symptoms}</td>

                                <td>

                                    {appointment.status === "APPROVED" && (
                                        <span className="badge bg-success">
                                            APPROVED
                                        </span>
                                    )}

                                    {appointment.status === "PENDING" && (
                                        <span className="badge bg-warning text-dark">
                                            PENDING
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
                                        className="btn btn-danger btn-sm"
                                        onClick={() =>
                                            cancelAppointment(appointment.id)
                                        }
                                    >
                                        Cancel
                                    </button>

                                </td>

                            </tr>

                        ))}

                        </tbody>

                    </table>

                    <div className="text-center mt-4">

                        <button
                            className="btn btn-secondary"
                            onClick={() => navigate("/patient")}
                        >
                            ← Back
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default MyAppointments;