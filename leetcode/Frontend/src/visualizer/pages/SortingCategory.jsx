import React from 'react';
import { Link } from 'react-router';
import './SortingCategory.css';

/**
 * Sorting Category Page
 * Shows all sorting algorithms with links to individual visualizers
 */
const SortingCategory = () => {
  const algorithms = [
    {
      id: 'bubble-sort',
      name: 'Bubble Sort',
      icon: '🫧',
      description: 'Repeatedly swap adjacent elements if they are in wrong order',
      complexity: 'O(n²)',
      available: true
    },
    {
      id: 'quick-sort',
      name: 'Quick Sort',
      icon: '⚡',
      description: 'Pick a pivot and partition array around it',
      complexity: 'O(n log n)',
      available: true
    },
    {
      id: 'selection-sort',
      name: 'Selection Sort',
      icon: '👆',
      description: 'Find minimum element and swap to front',
      complexity: 'O(n²)',
      available: true
    },
    {
      id: 'insertion-sort',
      name: 'Insertion Sort',
      icon: '📥',
      description: 'Build sorted array one element at a time',
      complexity: 'O(n²)',
      available: true
    },
    {
      id: 'merge-sort',
      name: 'Merge Sort',
      icon: '🔀',
      description: 'Divide and conquer - split, sort, and merge subarrays',
      complexity: 'O(n log n)',
      available: true
    },
    {
      id: 'heap-sort',
      name: 'Heap Sort',
      icon: '🏔️',
      description: 'Build a max heap and extract elements one by one',
      complexity: 'O(n log n)',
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
          <div className="header-icon">📊</div>
          <h1 className="header-title">Sorting Algorithms</h1>
          <p className="header-desc">
            Visualize how different sorting algorithms work step-by-step
          </p>
        </div>
      </div>

      {/* Algorithm Grid */}
      <div className="algo-grid">
        {algorithms.map((algo) => (
          <Link
            key={algo.id}
            to={algo.available ? `/visualizer/sorting/${algo.id}` : '#'}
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

export default SortingCategory;
