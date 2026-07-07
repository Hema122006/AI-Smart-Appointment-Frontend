import { useState } from "react";

function AISymptomChecker() {

    const [symptom, setSymptom] = useState("");

    const [result, setResult] = useState("");

    const checkSymptoms = () => {

        const text = symptom.toLowerCase();

        if (text.includes("fever") && text.includes("cough")) {

            setResult(
                "🤖 Possible Disease: Viral Fever / Flu\n\nRecommendation:\n✔ Drink plenty of fluids\n✔ Take adequate rest\n✔ Consult a physician if fever persists."
            );

        }

        else if (text.includes("headache")) {

            setResult(
                "🤖 Possible Cause: Migraine or Stress\n\nRecommendation:\n✔ Take proper rest\n✔ Stay hydrated\n✔ Reduce screen time."
            );

        }

        else if (text.includes("stomach")) {

            setResult(
                "🤖 Possible Cause: Gastritis / Food Poisoning\n\nRecommendation:\n✔ Drink ORS\n✔ Eat light food\n✔ Consult a doctor if pain increases."
            );

        }

        else if (text.includes("chest")) {

            setResult(
                "🤖 Chest pain may be serious.\n\nPlease consult a doctor immediately or visit the nearest hospital."
            );

        }

        else {

            setResult(
                "🤖 No prediction available.\n\nPlease consult your doctor for proper diagnosis."
            );

        }

    };

    return (

        <div className="container mt-5">

            <div className="card shadow-lg border-0">

                <div className="card-header bg-success text-white">

                    <h2>🤖 AI Symptom Checker</h2>

                </div>

                <div className="card-body">

                    <label className="form-label">

                        Enter Symptoms

                    </label>

                    <textarea
                        className="form-control"
                        rows={5}
                        placeholder="Example: Fever, Cough, Headache..."
                        value={symptom}
                        onChange={(e)=>setSymptom(e.target.value)}
                    />

                    <br/>

                    <button
                        className="btn btn-success"
                        onClick={checkSymptoms}
                    >
                        Analyze Symptoms
                    </button>

                    <hr/>

                    <h4>AI Result</h4>

                    <div className="alert alert-info">

                        <pre
                            style={{
                                whiteSpace:"pre-wrap",
                                fontFamily:"inherit"
                            }}
                        >
                            {result}
                        </pre>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default AISymptomChecker;