import React from 'react';
import { Link, useNavigate } from 'react-router';
import './SortingCategory.css';

/**
 * Dynamic Programming Category Page
 * Lists all DP algorithm visualizations
 */
const DynamicProgrammingCategory = () => {
  const navigate = useNavigate();

  const algorithms = [
    {
      id: 'knapsack',
      name: '0/1 Knapsack',
      icon: '🎒',
      description: 'Maximize value with weight constraint using DP table',
      complexity: 'O(n×W)',
      available: true
    },
    {
      id: 'lcs',
      name: 'Longest Common Subsequence',
      icon: '🔗',
      description: 'Find longest subsequence common to two sequences',
      complexity: 'O(m×n)',
      available: true
    },
    {
      id: 'lis',
      name: 'Longest Increasing Subsequence',
      icon: '📈',
      description: 'Find longest strictly increasing subsequence',
      complexity: 'O(n²) / O(n log n)',
      available: true
    },
    {
      id: 'matrix-chain',
      name: 'Matrix Chain Multiplication',
      icon: '🔢',
      description: 'Optimal parenthesization for matrix multiplication',
      complexity: 'O(n³)',
      available: false
    },
    {
      id: 'coin-change',
      name: 'Coin Change',
      icon: '🪙',
      description: 'Minimum coins needed to make a target sum',
      complexity: 'O(n×amount)',
      available: true
    },
    {
      id: 'edit-distance',
      name: 'Edit Distance',
      icon: '✏️',
      description: 'Minimum operations to convert one string to another',
      complexity: 'O(m×n)',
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
          <div className="header-icon">🧩</div>
          <h1 className="header-title">Dynamic Programming</h1>
          <p className="header-desc">
            Solve complex problems by breaking them into overlapping subproblems
          </p>
        </div>
      </div>

      {/* Algorithm Grid */}
      <div className="algo-grid">
        {algorithms.map((algo) => (
          <Link
            key={algo.id}
            to={algo.available ? `/visualizer/dynamic-programming/${algo.id}` : '#'}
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

export default DynamicProgrammingCategory;
