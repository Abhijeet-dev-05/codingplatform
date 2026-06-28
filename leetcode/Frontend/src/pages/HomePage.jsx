import { useEffect, useState } from "react";
import { NavLink } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import axiosClient from "../utils/axiosClient";
import { logoutUser } from "../authSlice";
import "./HomePage.css";

function Homepage() {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [problems, setProblems] = useState([]);
  const [solvedProblems, setSolvedProblems] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState({
    difficulty: "all",
    tag: "all",
    status: "all",
  });

  const PROBLEMS_PER_PAGE = 7;

  useEffect(() => {
    const fetchProblems = async () => {
      try {
        setLoading(true);
        const { data } = await axiosClient.get("/problem/getAllProblems");
        setProblems(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error fetching problems:", error);
        setProblems([]);
      } finally {
        setLoading(false);
      }
    };

    const fetchSolvedProblems = async () => {
      try {
        const { data } = await axiosClient.get("/problem/problemSolvedByUser");
        setSolvedProblems(Array.isArray(data) ? data : []);
      } catch (error) {
        setSolvedProblems([]);
      }
    };

    fetchProblems();
    if (user) fetchSolvedProblems();
  }, [user]);

  const handleLogout = () => {
    dispatch(logoutUser());
    setSolvedProblems([]);
  };

  const filteredProblems = problems.filter((problem) => {
    const difficultyMatch = filters.difficulty === "all" || problem.difficulty === filters.difficulty;
    const tagMatch = filters.tag === "all" || problem.tags === filters.tag;
    const statusMatch = filters.status === "all" ||
      (filters.status === "solved" && solvedProblems.some((sp) => sp._id === problem._id)) ||
      (filters.status === "unsolved" && !solvedProblems.some((sp) => sp._id === problem._id));
    const searchMatch = problem.title.toLowerCase().includes(searchQuery.toLowerCase());
    return difficultyMatch && tagMatch && statusMatch && searchMatch;
  });

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filteredProblems.length]);

  const solvedCount = solvedProblems.length;
  const totalCount = problems.length;
  const remainingCount = totalCount - solvedCount;
  const completionRate = totalCount > 0 ? Math.round((solvedCount / totalCount) * 100) : 0;

  // Pagination calculations
  const totalPages = Math.ceil(filteredProblems.length / PROBLEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * PROBLEMS_PER_PAGE;
  const endIndex = startIndex + PROBLEMS_PER_PAGE;
  const currentProblems = filteredProblems.slice(startIndex, endIndex);

  const handlePrevPage = () => {
    setCurrentPage(prev => Math.max(prev - 1, 1));
  };

  const handleNextPage = () => {
    setCurrentPage(prev => Math.min(prev + 1, totalPages));
  };

  const tags = ['array', 'linkedlist', 'graph', 'dp', 'string', 'sliding-window', 'two-pointers',
    'hashing', 'stack', 'queue', 'tree', 'binary-tree', 'bst', 'heap', 'sorting', 'searching', 'binary-search'];

  return (
    <div className="home-page">
      {/* Navbar */}
      <nav className="home-navbar">
        <NavLink to="/" className="home-logo">CodeArena</NavLink>

        <div className="navbar-actions">
          <div className="solved-badge">
            <span>⭐</span>
            <span>{solvedCount}/{totalCount} Solved</span>
          </div>

          <NavLink to="/visualizer" className="nav-btn visualizer">
            📊 Visualizer
          </NavLink>

          <NavLink to="/roadmap" className="nav-btn roadmap">
            🗺️ Roadmap
          </NavLink>

          <NavLink to="/review" className="nav-btn" style={{ color: '#f59e0b', background: 'rgba(245, 158, 11, 0.1)' }}>
            🧠 Review Queue
          </NavLink>

          <NavLink to="/career" className="nav-btn career">
            🧠 Career Guide
          </NavLink>

          <NavLink to="/ai-interview" className="nav-btn interview">
            🎯 AI Interview
          </NavLink>

          <div className="user-dropdown">
            <button className="user-btn" onClick={() => setDropdownOpen(!dropdownOpen)}>
              👤 {user?.firstName}
            </button>

            {dropdownOpen && (
              <ul className="dropdown-menu">
                <li>
                  <button onClick={handleLogout} className="dropdown-item">
                    ↪ Logout
                  </button>
                </li>
                <li>
                  <NavLink to="/dashboard" className="dropdown-item" onClick={() => setDropdownOpen(false)}>
                    📊 My Dashboard
                  </NavLink>
                </li>
                {user?.role === "admin" && (
                  <li>
                    <NavLink to="/admin" className="dropdown-item" onClick={() => setDropdownOpen(false)}>
                      ⚙️ Admin Panel
                    </NavLink>
                  </li>
                )}
              </ul>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="home-content">
        {/* Welcome */}
        <div className="welcome-section">
          <h1 className="welcome-title">
            Welcome, <span className="highlight">{user?.firstName}</span>!
          </h1>
          <p className="welcome-subtitle">Keep practicing and improving your skills</p>
        </div>

        {/* Stats */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon primary">
              <svg viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="stat-value primary">{solvedCount}</div>
            <div className="stat-label">Solved</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon secondary">
              <svg viewBox="0 0 20 20" fill="currentColor">
                <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
              </svg>
            </div>
            <div className="stat-value secondary">{totalCount}</div>
            <div className="stat-label">Total</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon success">
              <svg viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 0h8v12H6V4z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="stat-value success">{completionRate}%</div>
            <div className="stat-label">Complete</div>
          </div>

          <div className="stat-card">
            <div className="stat-icon warning">
              <svg viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.828a1 1 0 101.415-1.414L11 9.586V6z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="stat-value warning">{remainingCount}</div>
            <div className="stat-label">Remaining</div>
          </div>
        </div>

        {/* Search */}
        <div className="search-section">
          <div className="search-wrapper" style={{ position: 'relative' }}>
            <svg
              className="search-icon"
              viewBox="0 0 20 20"
              fill="currentColor"
              style={{
                position: 'absolute',
                left: '1rem',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#ff6b9d',
                width: '18px',
                height: '18px',
                zIndex: 1,
                pointerEvents: 'none'
              }}
            >
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
            <input
              type="text"
              placeholder="Search problems..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                background: '#231d2e',
                border: '1px solid #3d3551',
                borderRadius: '8px',
                padding: '0.75rem 1rem 0.75rem 2.75rem',
                fontSize: '0.9rem',
                color: '#f5f3ff',
                outline: 'none',
                height: '48px'
              }}
            />
          </div>
        </div>

        {/* Filters */}
        <div className="filters-row">
          <select
            className="filter-select"
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          >
            <option value="all">All Problems</option>
            <option value="solved">Solved</option>
            <option value="unsolved">Unsolved</option>
          </select>

          <select
            className="filter-select"
            value={filters.difficulty}
            onChange={(e) => setFilters({ ...filters, difficulty: e.target.value })}
          >
            <option value="all">All Difficulties</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>

          <select
            className="filter-select"
            value={filters.tag}
            onChange={(e) => setFilters({ ...filters, tag: e.target.value })}
          >
            <option value="all">All Tags</option>
            {tags.map(tag => (
              <option key={tag} value={tag}>{tag}</option>
            ))}
          </select>

          <div className="results-count">
            {filteredProblems.length} Result{filteredProblems.length !== 1 ? "s" : ""}
          </div>
        </div>

        {/* Problems List */}
        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
          </div>
        ) : filteredProblems.length > 0 ? (
          <>
            <div className="problems-list">
              {currentProblems.map((problem, index) => (
                <div key={problem._id} className="problem-card">
                  <div className="problem-info">
                    <span className="problem-number">#{startIndex + index + 1}</span>
                    <NavLink to={`/problem/${problem._id}`} className="problem-title-link">
                      {problem.title}
                    </NavLink>
                    {solvedProblems.some((sp) => sp._id === problem._id) && (
                      <span className="solved-check">✓ Solved</span>
                    )}
                  </div>
                  <div className="problem-tags">
                    <span className={`difficulty-badge ${problem.difficulty}`}>
                      {problem.difficulty}
                    </span>
                    <span className="tag-badge">{problem.tags}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="pagination-controls">
                <button
                  className="pagination-btn"
                  onClick={handlePrevPage}
                  disabled={currentPage === 1}
                >
                  ← Back
                </button>
                <span className="pagination-info">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  className="pagination-btn"
                  onClick={handleNextPage}
                  disabled={currentPage === totalPages}
                >
                  Next →
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="empty-state">
            <svg className="empty-icon" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            <h3 className="empty-title">No Problems Found</h3>
            <p className="empty-text">Try adjusting your filters or search query</p>
            <button
              onClick={() => {
                setFilters({ difficulty: 'all', tag: 'all', status: 'all' });
                setSearchQuery('');
              }}
              className="btn-clear"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Homepage;
