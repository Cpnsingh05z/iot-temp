
import { useState } from "react";

const TemperatureSummary = ({ record, onBack, onLogout }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  if (!record) {
    return <p>No train record selected.</p>;
  }

  const axles = record.axles || [];
  const startIndex = (currentPage - 1) * rowsPerPage;
  const currentAxles = axles.slice(startIndex, startIndex + rowsPerPage);
  const totalPages = Math.ceil(axles.length / rowsPerPage);

  const formatValue = (value) =>
    value === null || value === undefined ? "N/A" : Number(value).toFixed(2);

  const columns = [
    "Axle Number",
    "Vehicle Number",
    "Vehicle Type",
    "Left Axle Box (°C)",
    "Right Axle Box (°C)",
    "Axle Box Diff (°C)",
    "Left Brake Disc (°C)",
    "Right Brake Disc (°C)",
    "Brake Disc Diff (°C)",
    "Left Wheel (°C)",
    "Right Wheel (°C)",
    "Wheel Diff (°C)",
    "Speed (Km/H)"
  ];

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2>HAHW</h2>
        <p>▣ &nbsp; Device</p>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <button onClick={onLogout}>Logout</button>
        </header>

        <section className="page-content">
          <button className="back-button" onClick={onBack}>
            ← Back to Train List
          </button>

          <h1>Temperature Summary</h1>

          <p className="subtitle">
            Vehicle Type: {record.vehicleType || "N/A"}
          </p>

          <p className="subtitle">
            Detected:{" "}
            {new Date(
              record.detectionDateTime || record.createdAt
            ).toLocaleString("en-IN", {
              timeZone: "Asia/Kolkata"
            })}
          </p>

          <div className="table-container">
            <table className="temperature-table">
              <thead>
                <tr>
                  {columns.map((column) => (
                    <th key={column}>{column}</th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {currentAxles.length > 0 ? (
                  currentAxles.map((axle) => {
                    const temp = axle.temperature || {};

                    return (
                      <tr key={axle.axleNumber}>
                        <td>{axle.axleNumber}</td>
                        <td>{axle.vehicleNumber || "N/A"}</td>
                        <td>{axle.vehicleType || record.vehicleType || "N/A"}</td>
                        <td>{formatValue(temp.leftAxleBox)}</td>
                        <td>{formatValue(temp.rightAxleBox)}</td>
                        <td>{formatValue(temp.axleBoxDifference)}</td>
                        <td>{formatValue(temp.leftBrakeDisc)}</td>
                        <td>{formatValue(temp.rightBrakeDisc)}</td>
                        <td>{formatValue(temp.brakeDiscDifference)}</td>
                        <td>{formatValue(temp.leftWheel)}</td>
                        <td>{formatValue(temp.rightWheel)}</td>
                        <td>{formatValue(temp.wheelDifference)}</td>
                        <td>{formatValue(axle.speed ?? record.speed)}</td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={13}>No axle data available</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="pagination">
            <span>Total Axles: {axles.length}</span>

            <div>
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((page) => page - 1)}
              >
                Previous
              </button>

              <span> Page {currentPage} of {totalPages || 1} </span>

              <button
                disabled={currentPage >= totalPages}
                onClick={() => setCurrentPage((page) => page + 1)}
              >
                Next
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default TemperatureSummary;
