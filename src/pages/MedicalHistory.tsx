import { useEffect, useState } from "react";
import axios from "axios";

interface Appointment {

    id:number;

    patientName:string;

    doctorName:string;

    appointmentDate:string;

    appointmentTime:string;

    symptoms:string;

    status:string;

}

function MedicalHistory(){

    const [history,setHistory]=useState<Appointment[]>([]);

    const token=localStorage.getItem("token");

    const patientName=localStorage.getItem("patientName");

    useEffect(()=>{

        loadHistory();

    },[]);

    const loadHistory=async()=>{

        try{

            const response=await axios.get(

                `https://ai-smart-appointment-backend-9xol.onrender.com/api/appointments/history/${patientName}`,

                {

                    headers:{

                        Authorization:`Bearer ${token}`

                    }

                }

            );

            setHistory(response.data);

        }

        catch(error){

            alert("Unable to load medical history");

        }

    };

    return(

        <div className="container mt-5">

            <h2 className="text-primary mb-4">

                🏥 Medical History

            </h2>

            <table className="table table-striped table-bordered">

                <thead className="table-primary">

                    <tr>

                        <th>ID</th>

                        <th>Doctor</th>

                        <th>Date</th>

                        <th>Time</th>

                        <th>Symptoms</th>

                        <th>Status</th>

                    </tr>

                </thead>

                <tbody>

                    {history.map((item)=>(

                        <tr key={item.id}>

                            <td>{item.id}</td>

                            <td>{item.doctorName}</td>

                            <td>{item.appointmentDate}</td>

                            <td>{item.appointmentTime}</td>

                            <td>{item.symptoms}</td>

                            <td>{item.status}</td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}

export default MedicalHistory;