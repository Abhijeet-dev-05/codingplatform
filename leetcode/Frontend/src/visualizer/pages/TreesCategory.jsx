import React from 'react';
import { Link } from 'react-router';
import '../pages/SortingCategory.css';

/**
 * Trees Category Page
 */
const TreesCategory = () => {
  const algorithms = [
    {
      id: 'binary-tree-bfs',
      name: 'BFS (Level Order)',
      icon: '🔄',
      description: 'Traverse tree level by level using a queue',
      complexity: 'O(n)',
      available: true
    },
    {
      id: 'binary-tree-dfs',
      name: 'DFS (Inorder)',
      icon: '📍',
      description: 'Left → Root → Right recursive traversal',
      complexity: 'O(n)',
      available: false
    },
    {
      id: 'bst',
      name: 'Binary Search Tree',
      icon: '🔍',
      description: 'Insert, Search, Delete operations',
      complexity: 'O(log n)',
      available: false
    },
    {
      id: 'heap',
      name: 'Heap Operations',
      icon: '🏔️',
      description: 'Heapify, Insert, ExtractMax',
      complexity: 'O(log n)',
      available: false
    }
  ];

  return (
    <div className="sorting-category-page">
      <div className="particles">
        <div className="particle p1"></div>
        <div className="particle p2"></div>
      </div>

      <div className="category-header">
        <Link to="/visualizer" className="back-link">← Back to Visualizer</Link>
        <div className="header-content">
          <div className="header-icon">🌳</div>
          <h1 className="header-title">Tree Algorithms</h1>
          <p className="header-desc">
            Visualize tree structures and traversal algorithms
          </p>
        </div>
      </div>

      <div className="algo-grid">
        {algorithms.map((algo) => (
          <Link
            key={algo.id}
            to={algo.available ? `/visualizer/trees/${algo.id}` : '#'}
            className={`algo-card ${!algo.available ? 'coming-soon' : ''}`}
          >
            <div className="algo-icon">{algo.icon}</div>
            <h3 className="algo-name">{algo.name}</h3>
            <p className="algo-desc">{algo.description}</p>
            <div className="algo-footer">
              <span className="complexity-badge">Time: {algo.complexity}</span>
              {!algo.available && <span className="soon-tag">Coming Soon</span>}
            </div>
            {algo.available && <div className="try-btn">Try Now →</div>}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default TreesCategory;
