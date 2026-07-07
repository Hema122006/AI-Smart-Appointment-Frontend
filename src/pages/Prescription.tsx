import { useState } from "react";
import { jsPDF } from "jspdf";

function Prescription() {

    const [patientName, setPatientName] = useState("");
    const [doctorName, setDoctorName] = useState("");
    const [diagnosis, setDiagnosis] = useState("");
    const [medicines, setMedicines] = useState("");
    const [notes, setNotes] = useState("");

    const generatePDF = () => {

        const doc = new jsPDF();

        doc.setFontSize(22);
        doc.text("Smart Appointment System", 20, 20);

        doc.setFontSize(18);
        doc.text("Medical Prescription", 20, 35);

        doc.line(20, 40, 190, 40);

        doc.setFontSize(12);

        doc.text(`Patient Name : ${patientName}`, 20, 55);
        doc.text(`Doctor Name  : ${doctorName}`, 20, 65);

        doc.text("Diagnosis:", 20, 80);
        doc.text(diagnosis || "-", 20, 90);

        doc.text("Medicines:", 20, 110);
        doc.text(medicines || "-", 20, 120);

        doc.text("Notes:", 20, 150);
        doc.text(notes || "-", 20, 160);

        doc.line(20, 250, 190, 250);

        doc.text("Doctor Signature", 140, 270);

        doc.save(`Prescription_${patientName}.pdf`);

    };

    return (

        <div className="container mt-5">

            <div className="card shadow-lg">

                <div className="card-header bg-success text-white">

                    <h2>💊 Prescription Generator</h2>

                </div>

                <div className="card-body">

                    <input
                        className="form-control mb-3"
                        placeholder="Patient Name"
                        value={patientName}
                        onChange={(e)=>setPatientName(e.target.value)}
                    />

                    <input
                        className="form-control mb-3"
                        placeholder="Doctor Name"
                        value={doctorName}
                        onChange={(e)=>setDoctorName(e.target.value)}
                    />

                    <textarea
                        className="form-control mb-3"
                        rows={3}
                        placeholder="Diagnosis"
                        value={diagnosis}
                        onChange={(e)=>setDiagnosis(e.target.value)}
                    />

                    <textarea
                        className="form-control mb-3"
                        rows={4}
                        placeholder="Medicines (One per line)"
                        value={medicines}
                        onChange={(e)=>setMedicines(e.target.value)}
                    />

                    <textarea
                        className="form-control mb-3"
                        rows={3}
                        placeholder="Additional Notes"
                        value={notes}
                        onChange={(e)=>setNotes(e.target.value)}
                    />

                    <button
                        className="btn btn-success"
                        onClick={generatePDF}
                    >
                        📄 Download Prescription PDF
                    </button>

                </div>

            </div>

        </div>

    );

}

export default Prescription;