import { useEffect, useState } from "react";
import "../styles/Agents.css"
import { Link } from "react-router-dom";


function Agents() {

    const [rawData, setRawData] = useState([]);
    const [agent1Data, setAgent1Data] = useState([]);
    const [dataset, setDataset] = useState(null);

    useEffect(() => {

        fetch("http://127.0.0.1:8000/agents/raw")
            .then(res => res.json())
            .then(data => setRawData(data));

        fetch("http://127.0.0.1:8000/agents/agent1")
            .then(res => res.json())
            .then(data => setAgent1Data(data));

    }, []);

    // const runAgent1 = async () => {

    //     await fetch("http://127.0.0.1:8000/run-agent1");

    //     const raw = await fetch("http://127.0.0.1:8000/agents/raw");
    //     const rawData = await raw.json();
    //     setRawData(rawData);

    //     const agent = await fetch("http://127.0.0.1:8000/agents/agent1");
    //     const agentData = await agent.json();
    //     setAgent1Data(agentData);

    // };

    // const runAgent2 = async () => {
    //     await fetch("http://127.0.0.1:8000/run-agent2");
    //     alert("Agent 2 completed");
    // };

    const renderTable = (data) => {

        if (!data.length) return <p>No data</p>;

        const headers = Object.keys(data[0]);

        return (
            <table border="1" cellPadding="8">
                <thead>
                    <tr>
                        {headers.map((h, i) => (
                            <th key={i}>{h}</th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    {data.map((row, idx) => (
                        <tr key={idx}>
                            {headers.map((h, i) => (
                                <td key={i}>{row[h]}</td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        );
    };

    const loadDataset = async (name) => {

        try {

            if (name === "agent_1_output") {
                await fetch("http://127.0.0.1:8000/run-agent1");
            }

            if (name === "agent_2_output") {
                await fetch("http://127.0.0.1:8000/run-agent2");
            }

            if (name === "agent_3_output") {
                await fetch("http://127.0.0.1:8000/run-agent3");
            }

            const res = await fetch(`http://127.0.0.1:8000/dataset/${name}`);
            const data = await res.json();

            setDataset(data);
            console.log(data);

        } catch (err) {
            console.error("Error loading dataset:", err);
        }
    };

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

            <div className="agents-container">

                <h1>Agents Pipeline</h1>


                <button className="load-btn" onClick={() => loadDataset("incidents")}>
                    Raw Data
                </button>

                <button className="load-btn" onClick={() => loadDataset("agent_1_output")}>
                    Agent 1 Output
                </button>

                <button className="load-btn" onClick={() => loadDataset("agent_2_output")}>
                    Agent 2 Output
                </button>

                <button className="load-btn" onClick={() => loadDataset("agent_3_output")}>
                    Agent 3 Output
                </button>

                {dataset && dataset.headers && dataset.data && (
                    <div className="table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    {dataset.headers.map((h, i) => (
                                        <th key={i}>{h}</th>
                                    ))}
                                </tr>
                            </thead>

                            <tbody>
                                {dataset.data.map((row, i) => (
                                    <tr key={i}>
                                        {dataset.headers.map((h, j) => (
                                            <td key={j}>{row[h]}</td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

            </div>
        </div>
    );
}

export default Agents;