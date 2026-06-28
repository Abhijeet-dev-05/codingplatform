import React from 'react';
import { Link } from 'react-router';
import './SortingCategory.css';

/**
 * Stacks & Queues Category Page
 */
const StacksQueuesCategory = () => {
  const algorithms = [
    {
      id: 'stack',
      name: 'Stack (LIFO)',
      icon: '📚',
      description: 'Last In First Out - Push, Pop, Peek operations',
      complexity: 'O(1)',
      available: true
    },
    {
      id: 'queue',
      name: 'Queue (FIFO)',
      icon: '🚶‍♂️',
      description: 'First In First Out - Enqueue, Dequeue operations',
      complexity: 'O(1)',
      available: true
    },
    {
      id: 'monotonic-stack',
      name: 'Monotonic Stack',
      icon: '📈',
      description: 'Next Greater Element, Stock Span problems',
      complexity: 'O(n)',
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
          <div className="header-icon">📚</div>
          <h1 className="header-title">Stacks & Queues</h1>
          <p className="header-desc">
            Explore fundamental data structures with push, pop, enqueue, dequeue
          </p>
        </div>
      </div>

      {/* Algorithm Grid */}
      <div className="algo-grid">
        {algorithms.map((algo) => (
          <Link
            key={algo.id}
            to={algo.available ? `/visualizer/stacks-queues/${algo.id}` : '#'}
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
              <div className="try-btn">Try Now →</div>
            )}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default StacksQueuesCategory;
