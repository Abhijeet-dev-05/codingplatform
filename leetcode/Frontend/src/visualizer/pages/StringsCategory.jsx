import React from 'react';
import { Link, useNavigate } from 'react-router';
import './SortingCategory.css';

/**
 * Strings Category Page
 * Lists all string algorithm visualizations
 */
const StringsCategory = () => {
  const navigate = useNavigate();

  const algorithms = [
    {
      id: 'sliding-window',
      name: 'Sliding Window',
      icon: '🪟',
      description: 'Find subarrays/substrings with specific properties',
      complexity: 'O(n)',
      available: true
    },
    {
      id: 'two-pointers',
      name: 'Two Pointers',
      icon: '👆👆',
      description: 'Traverse from both ends or at different speeds',
      complexity: 'O(n)',
      available: true
    },
    {
      id: 'kmp',
      name: 'KMP Pattern Matching',
      icon: '🔤',
      description: 'Knuth-Morris-Pratt algorithm for pattern search',
      complexity: 'O(n + m)',
      available: true
    },
    {
      id: 'rabin-karp',
      name: 'Rabin-Karp',
      icon: '🔢',
      description: 'Rolling hash based pattern matching',
      complexity: 'O(n × m) avg O(n + m)',
      available: true
    },
    {
      id: 'z-algorithm',
      name: 'Z Algorithm',
      icon: '📐',
      description: 'Linear time pattern matching using Z-array',
      complexity: 'O(n + m)',
      available: true
    },
    {
      id: 'manacher',
      name: "Manacher's Algorithm",
      icon: '🔄',
      description: 'Find longest palindromic substring in O(n)',
      complexity: 'O(n)',
      available: true
    }
  ];

  return (
    <div className="sorting-category-page">
      {/* Background Particles */}
      <div className="particles">
        <div className="particle p1"></div>
        <div className="particle p2"></div>
        <div className="particle p3"></div>
      </div>

      {/* Header */}
      <div className="category-header">
        <Link to="/visualizer" className="back-link">← Back to Visualizer</Link>
        <div className="header-content">
          <div className="header-icon">📝</div>
          <h1 className="header-title">String Algorithms</h1>
          <p className="header-desc">
            Master string manipulation, pattern matching, and text processing
          </p>
        </div>
      </div>

      {/* Algorithm Grid */}
      <div className="algo-grid">
        {algorithms.map((algo) => (
          <Link
            key={algo.id}
            to={algo.available ? `/visualizer/strings/${algo.id}` : '#'}
            className={`algo-card ${!algo.available ? 'coming-soon' : ''}`}
          >
            <div className="algo-icon">{algo.icon}</div>
            <h3 className="algo-name">{algo.name}</h3>
            <p className="algo-desc">{algo.description}</p>
            <div className="algo-footer">
              <span className="complexity-badge">Time: {algo.complexity}</span>
              {!algo.available && <span className="soon-tag">Coming Soon</span>}
            </div>
            {algo.available && (
              <div className="try-btn">
                Try Now →
              </div>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default StringsCategory;
