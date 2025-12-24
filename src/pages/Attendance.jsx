import "./Attendance.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Attendance() {
  const navigate = useNavigate();

  const [attendance, setAttendance] = useState(() => {
    const saved = localStorage.getItem("attendance");
    return saved
      ? JSON.parse(saved)
      : [
          { subject: "Operating Systems", total: 45, attended: 38, color: "#4DB6AC" },
          { subject: "PSM", total: 30, attended: 23, color: "#9575CD" },
          { subject: "OOP", total: 45, attended: 41, color: "#64B5F6" },
          { subject: "Web Technologies", total: 45, attended: 40, color: "#F06292" },
          { subject: "Software Engineering", total: 45, attended: 34, color: "#81C784" },
          { subject: "Computer Networks", total: 45, attended: 36, color: "#FFB74D" },
          { subject: "IoT", total: 30, attended: 27, color: "#BA68C8" },
          { subject: "LSE", total: 20, attended: 17, color: "#E57373" },
        ];
  });

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn");
    if (loggedIn !== "true") navigate("/");
  }, [navigate]);

  useEffect(() => {
    localStorage.setItem("attendance", JSON.stringify(attendance));
  }, [attendance]);

  const updateAttendance = (index, field, value) => {
    const updated = [...attendance];
    const numValue = parseInt(value) || 0;
    
    // Ensure attended doesn't exceed total
    if (field === "attended" && numValue > updated[index].total) {
      updated[index][field] = updated[index].total;
    } else if (field === "total" && numValue < updated[index].attended) {
      // If reducing total below attended, adjust attended down
      updated[index].attended = Math.min(updated[index].attended, numValue);
      updated[index][field] = numValue;
    } else {
      updated[index][field] = numValue;
    }
    
    setAttendance(updated);
  };

  const clearAttendance = () => {
    if (window.confirm("Are you sure you want to clear all attendance data?")) {
      setAttendance(
        attendance.map((item) => ({ ...item, total: 0, attended: 0 }))
      );
    }
  };

  const getAttendanceStatus = (percent) => {
    if (percent >= 75) return { text: "Good", color: "#4CAF50", emoji: "✅" };
    if (percent >= 60) return { text: "Warning", color: "#FF9800", emoji: "⚠️" };
    return { text: "Low", color: "#F44336", emoji: "❌" };
  };

  const calculateOverall = () => {
    const totalClasses = attendance.reduce((sum, item) => sum + item.total, 0);
    const attendedClasses = attendance.reduce((sum, item) => sum + item.attended, 0);
    return totalClasses > 0 ? Math.round((attendedClasses / totalClasses) * 100) : 0;
  };

  const overallPercentage = calculateOverall();
  const overallStatus = getAttendanceStatus(overallPercentage);

  return (
    <div className="attendance-page">
      <header className="attendance-header">
        <div>
          <h1>Attendance Tracker</h1>
          <p className="subtitle">Monitor your class attendance percentage</p>
        </div>
        
        <div className="overall-stats">
          <div className="overall-card">
            <div className="overall-percentage" style={{ color: overallStatus.color }}>
              {overallPercentage}%
            </div>
            <div className="overall-details">
              <span className="overall-label">Overall Attendance</span>
              <span className="overall-status" style={{ color: overallStatus.color }}>
                {overallStatus.emoji} {overallStatus.text}
              </span>
            </div>
          </div>
        </div>
      </header>

      <div className="attendance-grid">
        {attendance.map((item, index) => {
          const percent = item.total > 0 ? Math.round((item.attended / item.total) * 100) : 0;
          const status = getAttendanceStatus(percent);
          const remaining = item.total - item.attended;

          return (
            <div 
              key={index} 
              className="attendance-card"
              style={{ borderColor: item.color }}
            >
              <div className="card-header">
                <h3 className="subject-name">{item.subject}</h3>
                <div className="attendance-percent" style={{ color: status.color }}>
                  {percent}%
                </div>
              </div>

              <div className="progress-container">
                <div className="progress-labels">
                  <span>Attendance Progress</span>
                  <span>{item.attended} / {item.total} classes</span>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill"
                    style={{
                      width: `${percent}%`,
                      backgroundColor: status.color
                    }}
                  ></div>
                </div>
                <div className="progress-status">
                  <span style={{ color: status.color }}>
                    {status.emoji} {status.text}
                  </span>
                  <span className="remaining">
                    {remaining} classes remaining
                  </span>
                </div>
              </div>

              <div className="attendance-inputs">
                <div className="input-group">
                  <label htmlFor={`attended-${index}`}>
                    <span className="input-label">Attended Classes</span>
                    <span className="input-hint">(0-{item.total})</span>
                  </label>
                  <input
                    id={`attended-${index}`}
                    type="number"
                    min="0"
                    max={item.total}
                    value={item.attended}
                    onChange={(e) => updateAttendance(index, "attended", e.target.value)}
                  />
                </div>
                
                <div className="input-group">
                  <label htmlFor={`total-${index}`}>
                    <span className="input-label">Total Classes</span>
                  </label>
                  <input
                    id={`total-${index}`}
                    type="number"
                    min="0"
                    value={item.total}
                    onChange={(e) => updateAttendance(index, "total", e.target.value)}
                  />
                </div>
              </div>

              <div className="attendance-actions">
                <button 
                  className="action-btn"
                  onClick={() => {
                    updateAttendance(index, "attended", item.attended + 1);
                  }}
                  disabled={item.attended >= item.total}
                >
                  Mark Present
                </button>
                <button 
                  className="action-btn secondary"
                  onClick={() => {
                    updateAttendance(index, "total", item.total + 1);
                  }}
                >
                  Add Class
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="page-actions">
        <button className="clear-btn" onClick={clearAttendance}>
          Clear All Data
        </button>
        <button 
          className="export-btn"
          onClick={() => alert("Export feature would be implemented here!")}
        >
          Export Report
        </button>
      </div>
    </div>
  );
}

export default Attendance;