import "./Resources.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Resources() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn");
    if (loggedIn !== "true") navigate("/");
  }, [navigate]);

  const resources = [
    { 
      id: 1,
      subject: "Operating Systems", 
      title: "Process Scheduling Algorithms", 
      type: "PDF", 
      size: "2.4 MB",
      uploadDate: "2024-12-20",
      downloads: 142,
      color: "#4DB6AC",
      description: "Detailed notes on CPU scheduling algorithms with examples"
    },
    { 
      id: 2,
      subject: "Data Structures", 
      title: "Stacks & Queues Implementation", 
      type: "PDF", 
      size: "1.8 MB",
      uploadDate: "2024-12-18",
      downloads: 98,
      color: "#9575CD",
      description: "Complete guide to stack and queue data structures"
    },
    { 
      id: 3,
      subject: "Discrete Mathematics", 
      title: "Graph Theory Notes", 
      type: "PDF", 
      size: "3.1 MB",
      uploadDate: "2024-12-15",
      downloads: 76,
      color: "#64B5F6",
      description: "Comprehensive notes on graph theory concepts"
    },
    { 
      id: 4,
      subject: "Web Technologies", 
      title: "React Hooks Tutorial", 
      type: "Video", 
      size: "45 MB",
      uploadDate: "2024-12-12",
      downloads: 210,
      color: "#F06292",
      description: "Video tutorial on React hooks and state management"
    },
    { 
      id: 5,
      subject: "Software Engineering", 
      title: "UML Diagrams Guide", 
      type: "PPT", 
      size: "5.2 MB",
      uploadDate: "2024-12-10",
      downloads: 89,
      color: "#81C784",
      description: "Presentation on UML diagrams and their applications"
    },
    { 
      id: 6,
      subject: "Computer Networks", 
      title: "TCP/IP Protocol Suite", 
      type: "PDF", 
      size: "4.7 MB",
      uploadDate: "2024-12-08",
      downloads: 124,
      color: "#FFB74D",
      description: "Complete reference for TCP/IP protocols"
    },
    { 
      id: 7,
      subject: "IoT", 
      title: "Arduino Projects Collection", 
      type: "ZIP", 
      size: "12.3 MB",
      uploadDate: "2024-12-05",
      downloads: 167,
      color: "#BA68C8",
      description: "Collection of Arduino project codes and schematics"
    },
    { 
      id: 8,
      subject: "Technical Writing", 
      title: "Research Paper Guidelines", 
      type: "DOC", 
      size: "0.8 MB",
      uploadDate: "2024-12-01",
      downloads: 203,
      color: "#E57373",
      description: "Guidelines for writing research papers and documentation"
    },
  ];

  const getTypeIcon = (type) => {
    switch(type.toLowerCase()) {
      case "pdf": return "📕";
      case "video": return "🎬";
      case "ppt": return "📊";
      case "zip": return "📦";
      case "doc": return "📄";
      default: return "📎";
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

  const filteredResources = resources.filter(resource =>
    resource.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
    resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    resource.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalSize = resources.reduce((sum, resource) => {
    const size = parseFloat(resource.size) || 0;
    return sum + size;
  }, 0);

  const totalDownloads = resources.reduce((sum, resource) => sum + resource.downloads, 0);

  return (
    <div className="resources-page">
      <header className="resources-header">
        <div>
          <h1>Study Resources</h1>
          <p className="subtitle">Downloadable materials for all your subjects</p>
        </div>
        
        <div className="resources-stats">
          <div className="stat-card">
            <div className="stat-value">{resources.length}</div>
            <div className="stat-label">Resources</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{totalDownloads}</div>
            <div className="stat-label">Downloads</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{totalSize.toFixed(1)} MB</div>
            <div className="stat-label">Total Size</div>
          </div>
        </div>
      </header>

      <div className="search-section">
        <div className="search-container">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search resources by subject, title, or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          {searchTerm && (
            <button 
              className="clear-search"
              onClick={() => setSearchTerm("")}
            >
              Clear
            </button>
          )}
        </div>
        <div className="filter-info">
          Showing {filteredResources.length} of {resources.length} resources
          {searchTerm && ` for "${searchTerm}"`}
        </div>
      </div>

      <div className="resources-grid">
        {filteredResources.map((resource) => (
          <div 
            key={resource.id} 
            className="resource-card"
            style={{ borderLeft: `4px solid ${resource.color}` }}
          >
            <div className="resource-header">
              <div className="resource-type">
                <span 
                  className="type-icon"
                  style={{ backgroundColor: `${resource.color}20` }}
                >
                  {getTypeIcon(resource.type)}
                </span>
                <div className="type-info">
                  <span className="type-name">{resource.type}</span>
                  <span className="file-size">{resource.size}</span>
                </div>
              </div>
              <div className="download-count">
                <span className="download-icon">⬇️</span>
                <span className="download-number">{resource.downloads}</span>
              </div>
            </div>

            <div className="resource-body">
              <h3 className="resource-title">{resource.title}</h3>
              <p className="resource-description">{resource.description}</p>
              
              <div className="resource-meta">
                <div className="meta-item">
                  <span className="meta-label">Subject:</span>
                  <span className="meta-value">{resource.subject}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">Uploaded:</span>
                  <span className="meta-value">{formatDate(resource.uploadDate)}</span>
                </div>
              </div>
            </div>

            <div className="resource-actions">
              <button 
                className="download-btn"
                style={{ backgroundColor: resource.color }}
                onClick={() => alert(`Downloading: ${resource.title}`)}
              >
                <span className="btn-icon">⬇️</span>
                Download
              </button>
              <button 
                className="preview-btn"
                onClick={() => alert(`Previewing: ${resource.title}`)}
              >
                <span className="btn-icon">👁️</span>
                Preview
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredResources.length === 0 && (
        <div className="no-results">
          <div className="no-results-icon">🔍</div>
          <h3>No resources found</h3>
          <p>Try adjusting your search terms</p>
          <button 
            className="clear-search-btn"
            onClick={() => setSearchTerm("")}
          >
            Clear Search
          </button>
        </div>
      )}
    </div>
  );
}

export default Resources;