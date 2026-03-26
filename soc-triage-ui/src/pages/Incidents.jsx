import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Incidents.css";

function Incidents() {
    const [incidents, setIncidents] = useState([]);
    const [headers, setHeaders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchIncidents = async () => {
            try {
                const res = await fetch("http://localhost:5000/api/incidents");
                const data = await res.json();

                if (res.ok && data.length > 0) {
                    setIncidents(data);

                    // extract headers dynamically from first row
                    setHeaders(Object.keys(data[0]).filter(h => h !== "_id"));
                }

                setLoading(false);
            } catch (err) {
                console.error(err);
                setLoading(false);
            }
        };

        fetchIncidents();
    }, []);

    function getRisk(type) {
        if (!type) return "Low";

        const t = type.toLowerCase();

        if (t.includes("brute") || t.includes("ransomware") || t.includes("malware"))
            return "High";

        if (t.includes("scan") || t.includes("login"))
            return "Medium";

        return "Low";
    }

    const clearIncidents = async () => {

        const confirmDelete = window.confirm("Delete all incidents?");
        if (!confirmDelete) return;

        await fetch("http://127.0.0.1:8000/clear-incidents", {
            method: "DELETE",
        });

        window.location.reload();
    };

    if (loading) return <p>Loading incidents...</p>;

    if (!incidents || incidents.length === 0) {
        return (
            <div className="dashboard-container">

                <aside className="sidebar">
                    <h2>COGNIX AI</h2>
                    <ul>
                        <li><Link to="/">Dashboard</Link></li>
                        <li><Link to="/upload">Upload</Link></li>
                        <li><Link to="/incidents">Incidents</Link></li>
                        <li>Alerts</li>
                        <li><Link to="/Agents">Agents</Link></li>

                        <li>Reports</li>
                        <li><Link to="/settings">Settings</Link></li>
                    </ul>
                </aside>

                <div className="incidents-container">
                    <h1>Incidents</h1>
                    <p className="empty">No incidents uploaded.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="dashboard-container">

            <aside className="sidebar">
                <h2>COGNIX AI</h2>
                <ul>
                    <li><Link to="/">Dashboard</Link></li>
                    <li><Link to="/upload">Upload</Link></li>
                    <li><Link to="/incidents">Incidents</Link></li>
                    <li>Alerts</li>
                    <li><Link to="/Agents">Agents</Link></li>
                    <li>Reports</li>
                    <li><Link to="/settings">Settings</Link></li>
                </ul>
            </aside>

            <main className="main-content">
                <div className="incidents-container">
                    <h1>Incidents</h1>
                    <button className="clear-btn" onClick={clearIncidents}>
                        Clear Incidents
                    </button>

                    <div className="table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th>#</th>
                                    {headers.map((h, i) => (
                                        <th key={i}>{h}</th>
                                    ))}
                                    <th>AI Risk</th>
                                    <th>Alert Type</th>
                                </tr>
                            </thead>

                            <tbody>
                                {incidents.map((row, idx) => (
                                    <tr key={row._id}>
                                        <td>{idx + 1}</td>

                                        {headers.map((h, i) => (
                                            <td key={i}>{row[h] || "—"}</td>
                                        ))}

                                        <td className={`risk ${getRisk(row.Type).toLowerCase()}`}>
                                            {getRisk(row.Type)}
                                        </td>
                                        <td>{row.Alert_Type || "—"}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>

        </div>
    );
}

export default Incidents;