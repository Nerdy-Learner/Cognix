import { Link } from "react-router-dom";
import "../styles/Dashboard.css";

function Dashboard() {
    return (
        <div className="dashboard-container">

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

            <main className="main-content">
                <header className="topbar">
                    <h1>SOC Incident Triage</h1>
                    <div className="profile">Admin</div>
                </header>

                <section className="cards">
                    <div className="card red">
                        <h3>High Risk</h3>
                        <p>2</p>
                    </div>

                    <div className="card orange">
                        <h3>Medium Risk</h3>
                        <p>2</p>
                    </div>

                    <div className="card green">
                        <h3>Low Risk</h3>
                        <p>1</p>
                    </div>

                    <div className="card blue">
                        <h3>Total Alerts</h3>
                        <p>5</p>
                    </div>
                </section>

                <section className="recent-alerts">
                    <h2>Recent Alerts</h2>
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Type</th>
                                <th>Risk</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>#101</td>
                                <td>Brute Force</td>
                                <td>High</td>
                                <td>Investigating</td>
                            </tr>
                            <tr>
                                <td>#102</td>
                                <td>Malware</td>
                                <td>Medium</td>
                                <td>Open</td>
                            </tr>
                        </tbody>
                    </table>
                </section>

            </main>
        </div >
    );
}

export default Dashboard;
