import "./Timetable.css";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Timetable() {
  const navigate = useNavigate();

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn");
    if (loggedIn !== "true") navigate("/");
  }, [navigate]);

  const schedule = {
    Monday: [
      { time: "9:00–10:00", subject: "Operating Systems", faculty: "Dr. P Vanajakshi", room: "CS-101", type: "Lecture" },
      { time: "10:00–11:00", subject: "PSM", faculty: "Mamatha CS", room: "CS-102", type: "Tutorial" },
      { time: "11:15–12:15", subject: "OOP", faculty: "Nagalaxmi", room: "CS-103", type: "Lab" },
      { time: "1:15–2:15", subject: "Web Technologies", faculty: "Dr. Srinivas Gowda", room: "CS-104", type: "Lecture" },
      { time: "2:15–3:15", subject: "Software Engineering", faculty: "KH Jinatul Islam", room: "CS-105", type: "Tutorial" },
      { time: "3:15–4:05", subject: "IoT", faculty: "Akshitha S", room: "CS-106", type: "Lab" },
    ],
    Tuesday: [
      { time: "9:00–10:00", subject: "Computer Networks", faculty: "Kavya M", room: "CS-201", type: "Lecture" },
      { time: "10:00–11:00", subject: "Operating Systems", faculty: "Dr. P Vanajakshi", room: "CS-202", type: "Lab" },
      { time: "11:15–12:15", subject: "PSM", faculty: "Mamatha CS", room: "CS-203", type: "Tutorial" },
      { time: "2:15–3:15", subject: "OOP", faculty: "Nagalaxmi", room: "CS-204", type: "Lecture" },
      { time: "3:15–4:05", subject: "Web Technologies", faculty: "Dr. Srinivas Gowda", room: "CS-205", type: "Lab" },
    ],
    Wednesday: [
      { time: "9:00–10:00", subject: "Software Engineering", faculty: "KH Jinatul Islam", room: "CS-301", type: "Lecture" },
      { time: "10:00–11:00", subject: "IoT", faculty: "Akshitha S", room: "CS-302", type: "Lab" },
      { time: "11:15–12:15", subject: "Computer Networks", faculty: "Kavya M", room: "CS-303", type: "Tutorial" },
      { time: "2:15–3:15", subject: "Operating Systems", faculty: "Dr. P Vanajakshi", room: "CS-304", type: "Lecture" },
      { time: "3:15–4:05", subject: "LSE", faculty: "Yashwanth KN", room: "LIB-101", type: "Lecture" },
    ],
    Thursday: [
      { time: "9:00–10:00", subject: "Web Technologies", faculty: "Dr. Srinivas Gowda", room: "CS-401", type: "Lecture" },
      { time: "10:00–11:00", subject: "Software Engineering", faculty: "KH Jinatul Islam", room: "CS-402", type: "Tutorial" },
      { time: "11:15–12:15", subject: "IoT", faculty: "Akshitha S", room: "CS-403", type: "Lab" },
      { time: "2:15–3:15", subject: "Computer Networks", faculty: "Kavya M", room: "CS-404", type: "Lecture" },
      { time: "3:15–4:05", subject: "LSE", faculty: "Yashwanth KN", room: "LIB-102", type: "Tutorial" },
    ],
    Friday: [
      { time: "9:00–10:00", subject: "Operating Systems", faculty: "Dr. P Vanajakshi", room: "CS-501", type: "Lab" },
      { time: "10:00–11:00", subject: "PSM", faculty: "Mamatha CS", room: "CS-502", type: "Lecture" },
      { time: "11:15–12:15", subject: "OOP", faculty: "Nagalaxmi", room: "CS-503", type: "Tutorial" },
      { time: "2:15–3:15", subject: "Web Technologies", faculty: "Dr. Srinivas Gowda", room: "CS-504", type: "Lab" },
      { time: "3:15–4:05", subject: "Software Engineering", faculty: "KH Jinatul Islam", room: "CS-505", type: "Lecture" },
    ],
  };

  const getTypeColor = (type) => {
    switch(type) {
      case "Lecture": return "#4DB6AC";
      case "Lab": return "#9575CD";
      case "Tutorial": return "#64B5F6";
      default: return "#9fb3c8";
    }
  };

  const getCurrentDay = () => {
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    return days[new Date().getDay()];
  };

  const currentDay = getCurrentDay();

  return (
    <div className="timetable-page">
      <header className="timetable-header">
        <div>
          <h1>Class Timetable</h1>
          <div className="header-info">
            <p className="subtitle">Semester III – Section 34 • Computer Science</p>
            <div className="current-day">
              <span className="day-label">Today is:</span>
              <span className="day-value">{currentDay}</span>
            </div>
          </div>
        </div>
        
        <div className="legend">
          <div className="legend-item">
            <span className="legend-color lecture"></span>
            <span>Lecture</span>
          </div>
          <div className="legend-item">
            <span className="legend-color lab"></span>
            <span>Lab</span>
          </div>
          <div className="legend-item">
            <span className="legend-color tutorial"></span>
            <span>Tutorial</span>
          </div>
        </div>
      </header>

      <div className="timetable-container">
        <div className="days-header">
          {Object.keys(schedule).map((day) => (
            <div 
              key={day} 
              className={`day-header ${day === currentDay ? 'current' : ''}`}
            >
              <h3>{day}</h3>
              <span className="day-classes">{schedule[day].length} classes</span>
            </div>
          ))}
        </div>

        <div className="timetable-grid">
          {Object.entries(schedule).map(([day, slots]) => (
            <div key={day} className="day-column">
              <div className="day-schedule">
                {day === "Monday" && (
                  <>
                    <div className="slot-break">
                      <span className="break-label">Break</span>
                      <span className="break-time">11:00–11:15</span>
                    </div>
                    <div className="slot-lunch">
                      <span className="lunch-label">Lunch</span>
                      <span className="lunch-time">12:15–1:15</span>
                    </div>
                  </>
                )}
                {day !== "Monday" && (
                  <>
                    <div className="slot-break">
                      <span className="break-label">Break</span>
                      <span className="break-time">11:00–11:15</span>
                    </div>
                    <div className="slot-lunch">
                      <span className="lunch-label">Lunch</span>
                      <span className="lunch-time">1:15–2:15</span>
                    </div>
                  </>
                )}
                {slots.map((slot, index) => (
                  <div 
                    key={index} 
                    className="class-slot"
                    style={{ borderColor: getTypeColor(slot.type) }}
                  >
                    <div className="slot-time">{slot.time}</div>
                    <div className="slot-subject">{slot.subject}</div>
                    <div className="slot-details">
                      <span className="slot-faculty">{slot.faculty}</span>
                      <div className="slot-meta">
                        <span className="slot-room">{slot.room}</span>
                        <span 
                          className="slot-type"
                          style={{ color: getTypeColor(slot.type) }}
                        >
                          {slot.type}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Timetable;