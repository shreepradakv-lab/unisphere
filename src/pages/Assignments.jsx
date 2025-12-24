import "./Assignments.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Assignments() {
  const navigate = useNavigate();

  // ✅ Load saved assignments from localStorage with backward compatibility
  const [assignments, setAssignments] = useState(() => {
    const saved = localStorage.getItem("assignments");
    if (saved) {
      const parsed = JSON.parse(saved);
      // Add missing properties for backward compatibility
      return parsed.map(item => ({
        ...item,
        priority: item.priority || "medium",
        description: item.description || "",
        id: item.id || Date.now() + Math.random()
      }));
    }
    return [];
  });

  // ✅ State for new assignment input
  const [newAssignment, setNewAssignment] = useState({
    title: "",
    subject: "",
    dueDate: "",
    priority: "medium",
    description: ""
  });

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn");
    if (loggedIn !== "true") navigate("/");
  }, [navigate]);

  useEffect(() => {
    localStorage.setItem("assignments", JSON.stringify(assignments));
  }, [assignments]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewAssignment(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const addAssignment = (e) => {
    e.preventDefault();
    if (!newAssignment.title.trim() || !newAssignment.subject.trim() || !newAssignment.dueDate) {
      alert("Please fill in all required fields");
      return;
    }

    const assignment = {
      id: Date.now(),
      ...newAssignment,
      completed: false
    };

    setAssignments([assignment, ...assignments]);
    setNewAssignment({
      title: "",
      subject: "",
      dueDate: "",
      priority: "medium",
      description: ""
    });
  };

  const toggleComplete = (id) => {
    setAssignments(assignments.map(assignment =>
      assignment.id === id 
        ? { ...assignment, completed: !assignment.completed }
        : assignment
    ));
  };

  const removeAssignment = (id) => {
    if (window.confirm("Are you sure you want to delete this assignment?")) {
      setAssignments(assignments.filter(assignment => assignment.id !== id));
    }
  };

  const getPriorityColor = (priority) => {
    switch(priority) {
      case "high": return "#F44336";
      case "medium": return "#FF9800";
      case "low": return "#4CAF50";
      default: return "#9fb3c8";
    }
  };

  const getDaysRemaining = (dueDate) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getStatusText = (completed, dueDate) => {
    if (completed) return { text: "Completed", color: "#4CAF50", emoji: "✅" };
    
    const days = getDaysRemaining(dueDate);
    if (days < 0) return { text: "Overdue", color: "#F44336", emoji: "⚠️" };
    if (days === 0) return { text: "Due Today", color: "#FF9800", emoji: "⏰" };
    if (days <= 3) return { text: `Due in ${days} days`, color: "#FF9800", emoji: "📅" };
    return { text: `Due in ${days} days`, color: "#9fb3c8", emoji: "📅" };
  };

  const pendingAssignments = assignments.filter(a => !a.completed).length;
  const completedAssignments = assignments.filter(a => a.completed).length;

  return (
    <div className="assignments-page">
      <header className="assignments-header">
        <div>
          <h1>Assignments</h1>
          <p className="subtitle">Track and manage your academic assignments</p>
        </div>
        
        <div className="assignments-stats">
          <div className="stat-card">
            <div className="stat-value">{pendingAssignments}</div>
            <div className="stat-label">Pending</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{completedAssignments}</div>
            <div className="stat-label">Completed</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{assignments.length}</div>
            <div className="stat-label">Total</div>
          </div>
        </div>
      </header>

      <div className="assignments-container">
        <div className="assignments-list">
          <h2 className="section-title">
            My Assignments
            <span className="section-count">({assignments.length})</span>
          </h2>
          
          {assignments.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📝</div>
              <h3>No assignments yet</h3>
              <p>Add your first assignment using the form on the right</p>
            </div>
          ) : (
            <div className="assignments-grid">
              {assignments.map((assignment) => {
                const status = getStatusText(assignment.completed, assignment.dueDate);
                const priorityColor = getPriorityColor(assignment.priority || "medium");
                const safePriority = assignment.priority || "medium";
                
                return (
                  <div 
                    key={assignment.id} 
                    className={`assignment-card ${assignment.completed ? 'completed' : ''}`}
                  >
                    <div className="card-header">
                      <div className="assignment-title">
                        <h3>{assignment.title}</h3>
                        <span 
                          className="priority-badge"
                          style={{ backgroundColor: `${priorityColor}20`, color: priorityColor }}
                        >
                          {safePriority.toUpperCase()}
                        </span>
                      </div>
                      
                      <div className="assignment-actions">
                        <button 
                          className="action-btn toggle-btn"
                          onClick={() => toggleComplete(assignment.id)}
                        >
                          {assignment.completed ? "Mark Incomplete" : "Mark Complete"}
                        </button>
                        <button 
                          className="action-btn delete-btn"
                          onClick={() => removeAssignment(assignment.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                    
                    <div className="assignment-details">
                      <div className="detail-item">
                        <span className="detail-label">Subject:</span>
                        <span className="detail-value">{assignment.subject}</span>
                      </div>
                      
                      <div className="detail-item">
                        <span className="detail-label">Due Date:</span>
                        <span className="detail-value">
                          {new Date(assignment.dueDate).toLocaleDateString('en-US', {
                            weekday: 'short',
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </span>
                      </div>
                      
                      {assignment.description && (
                        <div className="detail-item full-width">
                          <span className="detail-label">Description:</span>
                          <span className="detail-value">{assignment.description}</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="assignment-footer">
                      <div className="status-badge" style={{ color: status.color }}>
                        <span className="status-emoji">{status.emoji}</span>
                        <span className="status-text">{status.text}</span>
                      </div>
                      
                      <div className="completion-toggle">
                        <input
                          type="checkbox"
                          id={`complete-${assignment.id}`}
                          checked={assignment.completed}
                          onChange={() => toggleComplete(assignment.id)}
                        />
                        <label htmlFor={`complete-${assignment.id}`}>
                          {assignment.completed ? "Completed" : "Mark as Complete"}
                        </label>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
        
        <div className="add-assignment-form">
          <h2 className="section-title">Add New Assignment</h2>
          
          <form onSubmit={addAssignment}>
            <div className="form-group">
              <label htmlFor="title">Assignment Title *</label>
              <input
                id="title"
                name="title"
                type="text"
                placeholder="Enter assignment title"
                value={newAssignment.title}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="subject">Subject *</label>
              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="e.g., Operating Systems"
                value={newAssignment.subject}
                onChange={handleInputChange}
                required
              />
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="dueDate">Due Date *</label>
                <input
                  id="dueDate"
                  name="dueDate"
                  type="date"
                  value={newAssignment.dueDate}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="priority">Priority</label>
                <select
                  id="priority"
                  name="priority"
                  value={newAssignment.priority}
                  onChange={handleInputChange}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>
            
            <div className="form-group">
              <label htmlFor="description">Description (Optional)</label>
              <textarea
                id="description"
                name="description"
                placeholder="Add any additional details..."
                value={newAssignment.description}
                onChange={handleInputChange}
                rows="3"
              />
            </div>
            
            <button type="submit" className="submit-btn">
              <span className="btn-icon">➕</span>
              Add Assignment
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Assignments;