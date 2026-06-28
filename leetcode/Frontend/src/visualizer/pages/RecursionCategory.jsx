import React from 'react';
import { Link, useNavigate } from 'react-router';
import './SortingCategory.css';

/**
 * Recursion & Backtracking Category Page
 */
const RecursionCategory = () => {
  const navigate = useNavigate();

  const algorithms = [
    {
      id: 'recursion-tree',
      name: 'Recursion Tree',
      icon: '🌲',
      description: 'Visualize recursive call stack and tree structure',
      complexity: 'Varies',
      available: true
    },
    {
      id: 'n-queens',
      name: 'N-Queens Problem',
      icon: '👑',
      description: 'Place N queens on NxN board without attacking each other',
      complexity: 'O(N!)',
      available: true
    },
    {
      id: 'sudoku-solver',
      name: 'Sudoku Solver',
      icon: '🔢',
      description: 'Solve Sudoku puzzles using backtracking',
      complexity: 'O(9^(n×n))',
      available: true
    },
    {
      id: 'rat-maze',
      name: 'Rat in a Maze',
      icon: '🐭',
      description: 'Find path from source to destination in maze',
      complexity: 'O(2^(n²))',
      available: true
    },
    {
      id: 'subset-sum',
      name: 'Subset Sum',
      icon: '➕',
      description: 'Find subsets that sum to target value',
      complexity: 'O(2^n)',
      available: false
    },
    {
      id: 'permutations',
      name: 'Permutations',
      icon: '🔀',
      description: 'Generate all permutations of given elements',
      complexity: 'O(n!)',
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
          <div className="header-icon">🔄</div>
          <h1 className="header-title">Recursion & Backtracking</h1>
          <p className="header-desc">
            Solve complex problems by breaking them into smaller subproblems
          </p>
        </div>
      </div>

      {/* Algorithm Grid */}
      <div className="algo-grid">
        {algorithms.map((algo) => (
          <Link
            key={algo.id}
            to={algo.available ? `/visualizer/recursion/${algo.id}` : '#'}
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

export default RecursionCategory;
