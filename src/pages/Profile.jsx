import "./Profile.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();
  const [editMode, setEditMode] = useState(false);
  const [loading, setLoading] = useState(false);

  const [student, setStudent] = useState(() => {
    const saved = localStorage.getItem("studentProfile");
    return saved ? JSON.parse(saved) : {
      name: "Shree Kumar",
      id: "UNI2025CS01",
      email: "shree.kumar@unisphere.edu",
      department: "Computer Science",
      semester: "III",
      section: "34",
      phone: "+91 98765 43210",
      enrollmentYear: "2023",
      graduationYear: "2027",
      cgpa: "8.7",
      address: "123 Tech Street, Bangalore, Karnataka",
      bio: "Computer Science student passionate about web development, AI, and open source projects.",
      avatarColor: "#4DB6AC"
    };
  });

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn");
    if (loggedIn !== "true") navigate("/");
  }, [navigate]);

  useEffect(() => {
    localStorage.setItem("studentProfile", JSON.stringify(student));
  }, [student]);

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setEditMode(false);
      setLoading(false);
      alert("Profile updated successfully!");
    }, 800);
  };

  const getInitials = (name) => {
    return name
      .split(" ")
      .map(word => word[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const academicStats = [
    { label: "CGPA", value: student.cgpa, icon: "📊" },
    { label: "Attendance", value: "85%", icon: "✅" },
    { label: "Credits", value: "28", icon: "🎓" },
    { label: "Rank", value: "12/240", icon: "🏆" }
  ];

  const personalInfo = [
    { label: "Student ID", value: student.id, icon: "🆔" },
    { label: "Department", value: student.department, icon: "🏛️" },
    { label: "Semester", value: student.semester, icon: "📚" },
    { label: "Section", value: student.section, icon: "👥" },
    { label: "Email", value: student.email, icon: "📧" },
    { label: "Phone", value: student.phone, icon: "📱" },
    { label: "Enrollment Year", value: student.enrollmentYear, icon: "🎫" },
    { label: "Graduation Year", value: student.graduationYear, icon: "🎓" }
  ];

  return (
    <div className="profile-page">
      <header className="profile-header">
        <div>
          <h1>Student Profile</h1>
          <p className="subtitle">Manage your personal and academic information</p>
        </div>
        
        <button 
          className="edit-toggle-btn"
          onClick={() => setEditMode(!editMode)}
        >
          {editMode ? "Cancel Editing" : "Edit Profile"}
        </button>
      </header>

      <div className="profile-container">
        <div className="profile-sidebar">
          <div className="avatar-section">
            <div 
              className="avatar"
              style={{ backgroundColor: student.avatarColor }}
            >
              <span className="avatar-initials">{getInitials(student.name)}</span>
            </div>
            
            <div className="avatar-info">
              <h2 className="student-name">{student.name}</h2>
              <p className="student-id">{student.id}</p>
              <div className="student-status">
                <span className="status-dot active"></span>
                <span className="status-text">Active Student</span>
              </div>
            </div>
          </div>

          <div className="academic-stats">
            <h3 className="section-title">Academic Overview</h3>
            <div className="stats-grid">
              {academicStats.map((stat, index) => (
                <div key={index} className="stat-item">
                  <div className="stat-icon">{stat.icon}</div>
                  <div className="stat-content">
                    <div className="stat-value">{stat.value}</div>
                    <div className="stat-label">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bio-section">
            <h3 className="section-title">About</h3>
            <p className="bio-text">{student.bio}</p>
            <div className="address-info">
              <span className="address-icon">📍</span>
              <span className="address-text">{student.address}</span>
            </div>
          </div>
        </div>

        <div className="profile-main">
          <div className="profile-card">
            <div className="card-header">
              <h2>Personal Information</h2>
              <span className="last-updated">Last updated: Today</span>
            </div>

            {editMode ? (
              <form onSubmit={handleSubmit} className="edit-form">
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={student.name}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={student.email}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={student.phone}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="department">Department *</label>
                    <select
                      id="department"
                      name="department"
                      value={student.department}
                      onChange={handleChange}
                      required
                    >
                      <option value="Computer Science">Computer Science</option>
                      <option value="Electronics">Electronics</option>
                      <option value="Mechanical">Mechanical</option>
                      <option value="Civil">Civil</option>
                      <option value="Electrical">Electrical</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="semester">Semester</label>
                    <input
                      id="semester"
                      name="semester"
                      type="text"
                      value={student.semester}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="section">Section</label>
                    <input
                      id="section"
                      name="section"
                      type="text"
                      value={student.section}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group full-width">
                    <label htmlFor="address">Address</label>
                    <input
                      id="address"
                      name="address"
                      type="text"
                      value={student.address}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group full-width">
                    <label htmlFor="bio">Bio</label>
                    <textarea
                      id="bio"
                      name="bio"
                      value={student.bio}
                      onChange={handleChange}
                      rows="3"
                    />
                  </div>
                </div>

                <div className="form-actions">
                  <button 
                    type="button" 
                    className="cancel-btn"
                    onClick={() => setEditMode(false)}
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit" 
                    className="save-btn"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner"></span>
                        Saving...
                      </>
                    ) : (
                      "Save Changes"
                    )}
                  </button>
                </div>
              </form>
            ) : (
              <div className="info-grid">
                {personalInfo.map((info, index) => (
                  <div key={index} className="info-item">
                    <div className="info-icon">{info.icon}</div>
                    <div className="info-content">
                      <div className="info-label">{info.label}</div>
                      <div className="info-value">{info.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="additional-info">
            <div className="info-card">
              <h3 className="card-title">Account Settings</h3>
              <div className="settings-list">
                <button className="setting-item">
                  <span className="setting-icon">🔒</span>
                  <span className="setting-text">Change Password</span>
                  <span className="setting-arrow">→</span>
                </button>
                <button className="setting-item">
                  <span className="setting-icon">🔔</span>
                  <span className="setting-text">Notification Preferences</span>
                  <span className="setting-arrow">→</span>
                </button>
                <button className="setting-item">
                  <span className="setting-icon">🌙</span>
                  <span className="setting-text">Dark Mode</span>
                  <span className="setting-toggle">
                    <input type="checkbox" id="dark-mode" defaultChecked />
                    <label htmlFor="dark-mode"></label>
                  </span>
                </button>
              </div>
            </div>

            <div className="info-card">
              <h3 className="card-title">Quick Actions</h3>
              <div className="action-buttons">
                <button className="action-btn" onClick={() => navigate("/attendance")}>
                  <span className="action-icon">📊</span>
                  <span className="action-text">View Attendance</span>
                </button>
                <button className="action-btn" onClick={() => navigate("/assignments")}>
                  <span className="action-icon">📝</span>
                  <span className="action-text">Check Assignments</span>
                </button>
                <button className="action-btn" onClick={() => navigate("/resources")}>
                  <span className="action-icon">📚</span>
                  <span className="action-text">Download Resources</span>
                </button>
                <button className="action-btn" onClick={() => {
                  localStorage.removeItem("isLoggedIn");
                  navigate("/");
                }}>
                  <span className="action-icon">🚪</span>
                  <span className="action-text">Logout</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;