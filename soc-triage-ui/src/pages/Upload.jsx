import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import "../styles/Upload.css";

function Upload({ setIncidents }) {
    const [file, setFile] = useState(null);
    const [status, setStatus] = useState("");
    const navigate = useNavigate();

    const handleUpload = async () => {
        if (!file) {
            setStatus("Please select a CSV file first.");
            return;
        }

        const reader = new FileReader();
        reader.onload = async (e) => {
            const text = e.target.result;
            const lines = text.trim().split("\n");

            if (lines.length < 2) {
                setStatus("CSV file is empty or invalid.");
                return;
            }

            const headers = lines[0].split(",").map(h => h.trim());
            const data = lines.slice(1).map(line => {
                const values = line.split(",");
                let obj = {};
                headers.forEach((h, i) => {
                    obj[h] = values[i]?.trim() || "";
                });
                return obj;
            });

            // Send CSV data to backend
            try {
                const res = await fetch("http://localhost:5000/api/incidents", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ data }),
                });
                const result = await res.json();
                if (res.ok) {
                    await fetch("http://127.0.0.1:8000/run-agent1");
                    setStatus(`CSV uploaded! ${result.count} records stored in DB.`);
                } else {
                    setStatus(result.message || "Upload failed");
                }
            } catch (err) {
                console.error(err);
                setStatus("Error connecting to server");
            }
        };
        reader.readAsText(file);
    };

    return (
        <div className="upload-container">

            <aside className="sidebar">
                <h2>COGNIX AI</h2>
                <ul>
                    <li>
                        <Link to="/">Dashboard</Link>
                    </li>
                    <li>
                        <Link to="/upload">Upload</Link>
                    </li>
                    <li>
                        <Link to="/incidents">Incidents</Link>
                    </li>
                    <li>Alerts</li>
                    <li>
                        <Link to="/Agents">Agents</Link>
                    </li>
                    <li>Reports</li>
                    <li>
                        <Link to="/settings">Settings</Link>
                    </li>
                </ul>
            </aside>

            <div className="Upload">

                <div className="upload-card">
                    <h1>Upload Incident Logs</h1>
                    <p>Upload SOC alert CSV files for triage analysis</p>

                    <input
                        type="file"
                        accept=".csv"
                        onChange={(e) => setFile(e.target.files[0])}
                    />

                    <button onClick={handleUpload}>
                        Upload CSV
                    </button>

                    {status && <p className="status">{status}</p>}
                </div>
            </div>
        </div>
    );
}

export default Upload;
