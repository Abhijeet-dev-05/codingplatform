import React from 'react';
import { Link, useNavigate } from 'react-router';
import './SortingCategory.css';

/**
 * Searching Category Page
 * Lists all searching algorithm visualizations
 */
const SearchingCategory = () => {
  const navigate = useNavigate();

  const algorithms = [
    {
      id: 'binary-search',
      name: 'Binary Search',
      icon: '🎯',
      description: 'Efficiently find elements in sorted arrays - O(log n)',
      complexity: 'O(log n)',
      available: true
    },
    {
      id: 'linear-search',
      name: 'Linear Search',
      icon: '👀',
      description: 'Simple sequential search through elements',
      complexity: 'O(n)',
      available: true
    },
    {
      id: 'jump-search',
      name: 'Jump Search',
      icon: '🦘',
      description: 'Search by jumping ahead in fixed steps',
      complexity: 'O(√n)',
      available: false
    },
    {
      id: 'interpolation-search',
      name: 'Interpolation Search',
      icon: '📊',
      description: 'Improved binary search for uniformly distributed data',
      complexity: 'O(log log n)',
      available: false
    },
    {
      id: 'exponential-search',
      name: 'Exponential Search',
      icon: '📈',
      description: 'Find range then binary search - great for unbounded arrays',
      complexity: 'O(log n)',
      available: false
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
          <div className="header-icon">🔍</div>
          <h1 className="header-title">Searching Algorithms</h1>
          <p className="header-desc">
            Find elements efficiently with various search techniques
          </p>
        </div>
      </div>

      {/* Algorithm Grid */}
      <div className="algo-grid">
        {algorithms.map((algo) => (
          <Link
            key={algo.id}
            to={algo.available ? `/visualizer/searching/${algo.id}` : '#'}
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

export default SearchingCategory;
