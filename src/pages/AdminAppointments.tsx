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

function AdminAppointments() {

    const navigate = useNavigate();

    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");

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

    const deleteAppointment = async (id: number) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this appointment?"
        );

        if (!confirmDelete) return;

        try {

            await axios.delete(
                `https://ai-smart-appointment-backend-9xol.onrender.com/api/appointments/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("Appointment Deleted Successfully");

            loadAppointments();

        } catch (error) {

            alert("Unable to delete appointment");

        }

    };

    const filteredAppointments = appointments.filter((appointment) => {

        const matchesSearch = appointment.patientName
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchesStatus =
            statusFilter === "ALL" ||
            appointment.status === statusFilter;

        return matchesSearch && matchesStatus;

    });

    return (

        <div className="container mt-5">

            <div className="card shadow-lg border-0">

                <div className="card-header bg-dark text-white">

                    <h2>👨‍💼 Admin - Manage Appointments</h2>

                </div>

                <div className="card-body">

                    <div className="row mb-4">

                        <div className="col-md-6">

                            <input
                                type="text"
                                className="form-control"
                                placeholder="🔍 Search Patient Name..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />

                        </div>

                        <div className="col-md-6">

                            <select
                                className="form-select"
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                            >

                                <option value="ALL">All Status</option>
                                <option value="PENDING">Pending</option>
                                <option value="APPROVED">Approved</option>
                                <option value="REJECTED">Rejected</option>

                            </select>

                        </div>

                    </div>

                    <table className="table table-hover table-bordered align-middle">

                        <thead className="table-dark">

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

                            {filteredAppointments.length > 0 ? (

                                filteredAppointments.map((appointment) => (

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
                                                className="btn btn-danger btn-sm"
                                                onClick={() =>
                                                    deleteAppointment(appointment.id)
                                                }
                                            >
                                                🗑 Delete
                                            </button>

                                        </td>

                                    </tr>

                                ))

                            ) : (

                                <tr>

                                    <td colSpan={8} className="text-center">

                                        No Appointments Found

                                    </td>

                                </tr>

                            )}

                        </tbody>

                    </table>

                    <div className="text-center mt-4">

                        <button
                            className="btn btn-secondary"
                            onClick={() => navigate("/admin")}
                        >
                            ← Back to Dashboard
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default AdminAppointments;