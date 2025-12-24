import "./Announcements.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Announcements() {
  const navigate = useNavigate();

  const [announcements, setAnnouncements] = useState(() => {
    const saved = localStorage.getItem("announcements");
    if (saved) {
      const parsed = JSON.parse(saved);
      // Add missing properties for backward compatibility
      return parsed.map(item => ({
        ...item,
        priority: item.priority || "medium",
        category: item.category || "General",
        author: item.author || "Admin",
        time: item.time || new Date().toLocaleTimeString('en-US', { 
          hour: '2-digit', 
          minute: '2-digit', 
          hour12: true 
        }),
        id: item.id || Date.now() + Math.random()
      }));
    }
    return [
      {
        id: 1,
        title: "Mid-term Exam Schedule Update",
        message: "The mid-term exams for Semester III have been rescheduled. Please check the updated timetable on the portal. All exams will be conducted in the respective department halls.",
        date: "2024-12-24",
        time: "10:30 AM",
        author: "Examination Department",
        priority: "high",
        category: "Exams"
      },
      {
        id: 2,
        title: "Library Maintenance Notice",
        message: "The central library will be closed for maintenance this Saturday (December 28th). All online resources will remain accessible. The library will reopen on Monday with extended hours.",
        date: "2024-12-23",
        time: "3:45 PM",
        author: "Library Administration",
        priority: "medium",
        category: "Infrastructure"
      },
      {
        id: 3,
        title: "Tech Fest 2024 Registrations Open",
        message: "Annual Tech Fest registrations are now open. Participate in coding competitions, hackathons, and workshops. Last date for registration: January 5th, 2025.",
        date: "2024-12-22",
        time: "11:00 AM",
        author: "Student Council",
        priority: "medium",
        category: "Events"
      },
      {
        id: 4,
        title: "Project Submission Deadline Extended",
        message: "The deadline for Software Engineering project submissions has been extended by one week. New deadline: January 15th, 2025. Please coordinate with your project guides.",
        date: "2024-12-21",
        time: "2:15 PM",
        author: "Dr. Srinivas Gowda",
        priority: "high",
        category: "Academics"
      }
    ];
  });

  const [newAnnouncement, setNewAnnouncement] = useState({
    title: "",
    message: "",
    category: "General",
    priority: "medium"
  });

  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn");
    if (loggedIn !== "true") navigate("/");
  }, [navigate]);

  useEffect(() => {
    localStorage.setItem("announcements", JSON.stringify(announcements));
  }, [announcements]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewAnnouncement(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const addAnnouncement = (e) => {
    e.preventDefault();
    if (!newAnnouncement.title.trim() || !newAnnouncement.message.trim()) {
      alert("Please fill in both title and message");
      return;
    }

    const now = new Date();
    const announcement = {
      id: Date.now(),
      ...newAnnouncement,
      date: now.toISOString().split('T')[0],
      time: now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true }),
      author: "Admin"
    };

    setAnnouncements([announcement, ...announcements]);
    setNewAnnouncement({
      title: "",
      message: "",
      category: "General",
      priority: "medium"
    });
  };

  const removeAnnouncement = (id) => {
    if (window.confirm("Are you sure you want to delete this announcement?")) {
      setAnnouncements(announcements.filter(ann => ann.id !== id));
    }
  };

  const getPriorityColor = (priority) => {
    const safePriority = priority || "medium";
    switch(safePriority) {
      case "high": return "#F44336";
      case "medium": return "#FF9800";
      case "low": return "#4CAF50";
      default: return "#9fb3c8";
    }
  };

  const getCategoryColor = (category) => {
    const safeCategory = category || "General";
    switch(safeCategory) {
      case "Exams": return "#4DB6AC";
      case "Academics": return "#9575CD";
      case "Events": return "#64B5F6";
      case "Infrastructure": return "#F06292";
      default: return "#81C784";
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getTimeAgo = (dateString, timeString) => {
    const announcementTime = new Date(`${dateString}T${timeString}`);
    const now = new Date();
    const diffMs = now - announcementTime;
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays}d ago`;
    return formatDate(dateString);
  };

  const filteredAnnouncements = filter === "all" 
    ? announcements 
    : announcements.filter(ann => ann.category === filter || ann.priority === filter);

  const categories = ["All", "Exams", "Academics", "Events", "Infrastructure", "General"];
  const priorities = ["High", "Medium", "Low"];

  return (
    <div className="announcements-page">
      <header className="announcements-header">
        <div>
          <h1>Announcements</h1>
          <p className="subtitle">Latest updates from faculty and administration</p>
        </div>
        
        <div className="announcements-stats">
          <div className="stat-card">
            <div className="stat-value">{announcements.length}</div>
            <div className="stat-label">Total</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">
              {announcements.filter(a => (a.priority || "medium") === "high").length}
            </div>
            <div className="stat-label">High Priority</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">
              {new Set(announcements.map(a => a.category || "General")).size}
            </div>
            <div className="stat-label">Categories</div>
          </div>
        </div>
      </header>

      <div className="announcements-controls">
        <div className="filters">
          <div className="filter-group">
            <span className="filter-label">Filter by:</span>
            <div className="filter-buttons">
              <button 
                className={`filter-btn ${filter === "all" ? "active" : ""}`}
                onClick={() => setFilter("all")}
              >
                All Announcements
              </button>
              {categories.slice(1).map(category => (
                <button
                  key={category}
                  className={`filter-btn ${filter === category ? "active" : ""}`}
                  onClick={() => setFilter(category)}
                  style={{ 
                    backgroundColor: filter === category ? `${getCategoryColor(category)}20` : '',
                    color: filter === category ? getCategoryColor(category) : ''
                  }}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
          
          <div className="priority-filters">
            {priorities.map(priority => (
              <button
                key={priority}
                className={`priority-filter ${filter === priority.toLowerCase() ? "active" : ""}`}
                onClick={() => setFilter(priority.toLowerCase())}
                style={{ 
                  backgroundColor: filter === priority.toLowerCase() ? `${getPriorityColor(priority.toLowerCase())}20` : '',
                  color: filter === priority.toLowerCase() ? getPriorityColor(priority.toLowerCase()) : ''
                }}
              >
                {priority}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="announcements-container">
        <div className="announcements-list">
          <h2 className="section-title">
            Latest Updates
            <span className="section-count">({filteredAnnouncements.length})</span>
          </h2>
          
          {filteredAnnouncements.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📢</div>
              <h3>No announcements found</h3>
              <p>Try changing your filters or add a new announcement</p>
              <button 
                className="clear-filter-btn"
                onClick={() => setFilter("all")}
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="announcements-grid">
              {filteredAnnouncements.map((announcement) => {
                const safePriority = announcement.priority || "medium";
                const safeCategory = announcement.category || "General";
                const priorityColor = getPriorityColor(safePriority);
                const categoryColor = getCategoryColor(safeCategory);
                
                return (
                  <div 
                    key={announcement.id} 
                    className="announcement-card"
                    style={{ borderLeft: `4px solid ${priorityColor}` }}
                  >
                    <div className="announcement-header">
                      <div className="announcement-title">
                        <h3>{announcement.title}</h3>
                        <div className="announcement-tags">
                          <span 
                            className="category-tag"
                            style={{ 
                              backgroundColor: `${categoryColor}20`,
                              color: categoryColor
                            }}
                          >
                            {safeCategory}
                          </span>
                          <span 
                            className="priority-tag"
                            style={{ 
                              backgroundColor: `${priorityColor}20`,
                              color: priorityColor
                            }}
                          >
                            {safePriority.toUpperCase()}
                          </span>
                        </div>
                      </div>
                      <button 
                        className="delete-btn"
                        onClick={() => removeAnnouncement(announcement.id)}
                      >
                        ×
                      </button>
                    </div>
                    
                    <div className="announcement-body">
                      <p className="announcement-message">{announcement.message}</p>
                    </div>
                    
                    <div className="announcement-footer">
                      <div className="announcement-meta">
                        <div className="meta-item">
                          <span className="meta-icon">👤</span>
                          <span className="meta-text">{announcement.author || "Admin"}</span>
                        </div>
                        <div className="meta-item">
                          <span className="meta-icon">📅</span>
                          <span className="meta-text">{formatDate(announcement.date)}</span>
                        </div>
                        <div className="meta-item">
                          <span className="meta-icon">⏰</span>
                          <span className="meta-text">{announcement.time || "N/A"}</span>
                        </div>
                      </div>
                      <div className="time-ago">
                        {getTimeAgo(announcement.date, announcement.time || "12:00 PM")}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
        
        <div className="add-announcement-form">
          <h2 className="section-title">Create Announcement</h2>
          
          <form onSubmit={addAnnouncement}>
            <div className="form-group">
              <label htmlFor="title">Title *</label>
              <input
                id="title"
                name="title"
                type="text"
                placeholder="Enter announcement title"
                value={newAnnouncement.title}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="category">Category</label>
                <select
                  id="category"
                  name="category"
                  value={newAnnouncement.category}
                  onChange={handleInputChange}
                >
                  <option value="General">General</option>
                  <option value="Exams">Exams</option>
                  <option value="Academics">Academics</option>
                  <option value="Events">Events</option>
                  <option value="Infrastructure">Infrastructure</option>
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="priority">Priority</label>
                <select
                  id="priority"
                  name="priority"
                  value={newAnnouncement.priority}
                  onChange={handleInputChange}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="message">Message *</label>
              <textarea
                id="message"
                name="message"
                placeholder="Enter announcement details..."
                value={newAnnouncement.message}
                onChange={handleInputChange}
                rows="5"
                required
              />
            </div>
            
            <button type="submit" className="submit-btn">
              <span className="btn-icon">📢</span>
              Post Announcement
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Announcements;