import { useState, useEffect, useRef } from 'react';
import Editor from '@monaco-editor/react';
import { useParams, Link } from 'react-router';
import axiosClient from "../utils/axiosClient";
import SubmissionHistory from "../components/SubmissionHistory";
import ChatAi from '../components/ChatAi';
import Editorial from '../components/Editorial';
import CodeReview from '../components/CodeReview';
import SolutionsTab from '../components/SolutionsTab';
import './ProblemPage.css';

const langMap = {
  cpp: 'C++',
  java: 'Java',
  javascript: 'JavaScript',
  python: 'Python'
};

const ProblemPage = () => {
  const [problem, setProblem] = useState(null);
  const [selectedLanguage, setSelectedLanguage] = useState('javascript');
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(true);
  const [isRunning, setIsRunning] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [runResult, setRunResult] = useState(null);
  const [submitResult, setSubmitResult] = useState(null);
  const [latestSubmissionId, setLatestSubmissionId] = useState(null);
  const [activeLeftTab, setActiveLeftTab] = useState('description');
  const [activeRightTab, setActiveRightTab] = useState('code');
  const editorRef = useRef(null);
  const { problemId } = useParams();

  // Video Editorial State
  const [videoEditorial, setVideoEditorial] = useState(null);
  const [videoLoading, setVideoLoading] = useState(false);

  // Fetch problem data with fallback logic
  useEffect(() => {
    const fetchProblem = async () => {
      setLoading(true);
      try {
        const response = await axiosClient.get(`/problem/problemById/${problemId}`);
        const problemData = response.data;
        setProblem(problemData);
        
        // Try multiple matching strategies for initial language
        let startCode = problemData.startCode?.find(sc => 
          sc.language?.toLowerCase() === langMap[selectedLanguage]?.toLowerCase()
        );
        
        if (!startCode) {
          startCode = problemData.startCode?.find(sc => 
            sc.language?.toLowerCase() === selectedLanguage?.toLowerCase()
          );
        }
        
        if (!startCode && problemData.startCode?.length > 0) {
          startCode = problemData.startCode[0];
        }
        
        setCode(startCode?.initialCode || '// Write your code here\n');
      } catch (error) {
        console.error('Error fetching problem:', error);
        setCode('// Error loading problem');
      } finally {
        setLoading(false);
      }
    };

    fetchProblem();
  }, [problemId]); // Only re-fetch when problemId changes

  // Fetch video editorial when Editorial tab is selected
  useEffect(() => {
    const fetchVideoEditorial = async () => {
      if (activeLeftTab === 'editorial' && !videoEditorial && !videoLoading) {
        setVideoLoading(true);
        try {
          const response = await axiosClient.get(`/video/get/${problemId}`);
          if (response.data.exists) {
            setVideoEditorial(response.data.video);
          } else {
            setVideoEditorial(null);
          }
        } catch (error) {
          console.error('Error fetching video editorial:', error);
          setVideoEditorial(null);
        } finally {
          setVideoLoading(false);
        }
      }
    };

    fetchVideoEditorial();
  }, [activeLeftTab, problemId]);


  // Update code when language changes
  useEffect(() => {
    if (problem) {
      let startCode = problem.startCode?.find(sc => 
        sc.language?.toLowerCase() === langMap[selectedLanguage]?.toLowerCase()
      );
      
      if (!startCode) {
        startCode = problem.startCode?.find(sc => 
          sc.language?.toLowerCase() === selectedLanguage?.toLowerCase()
        );
      }
      
      if (!startCode && problem.startCode?.length > 0) {
        startCode = problem.startCode[0];
      }
      
      setCode(startCode?.initialCode || '// Write your code here\n');
    }
  }, [selectedLanguage, problem]);

  const handleEditorDidMount = (editor) => {
    editorRef.current = editor;
  };

  const handleRun = async () => {
    setIsRunning(true);
    setRunResult(null);
    
    try {
      const response = await axiosClient.post(`/submission/run/${problemId}`, {
        code,
        language: selectedLanguage
      });
      setRunResult(response.data);
      setActiveRightTab('testcase');
    } catch (error) {
      console.error('Error running code:', error);
      setRunResult({
        success: false,
        error: 'Failed to run code'
      });
      setActiveRightTab('testcase');
    } finally {
      setIsRunning(false);
    }
  };

  const handleSubmitCode = async () => {
    setIsSubmitting(true);
    setSubmitResult(null);
    
    try {
      const response = await axiosClient.post(`/submission/submit/${problemId}`, {
        code,
        language: selectedLanguage
      });
      setSubmitResult(response.data);
      if (response.data.submissionId) {
        setLatestSubmissionId(response.data.submissionId);
      }
      setActiveRightTab('result');
    } catch (error) {
      console.error('Error submitting code:', error);
      setSubmitResult({
        accepted: false,
        error: 'Submission failed'
      });
      setActiveRightTab('result');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getMonacoLanguage = (lang) => {
    const map = { javascript: 'javascript', java: 'java', cpp: 'cpp', python: 'python' };
    return map[lang] || 'javascript';
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="problem-page-container">
      {/* Back to Home Button */}
      <div className="back-to-home-header">
        <Link to="/" className="back-to-home-btn">
          ← Back to Home
        </Link>
      </div>

      <div className="problem-split-panel">
        {/* LEFT PANEL */}
        <div className="problem-left-panel">
          <div className="problem-tabs">
            {['description', 'editorial', 'solutions', 'submissions', 'ai-tutor'].map(tab => (
              <button
                key={tab}
                className={`problem-tab ${activeLeftTab === tab ? 'active' : ''}`}
                onClick={() => setActiveLeftTab(tab)}
              >
                {tab === 'ai-tutor' ? '🤖 AI Tutor' : tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          <div className="problem-content">
            {problem && (
              <>
                {activeLeftTab === 'description' && (
                  <div>
                    <div className="problem-header">
                      <h1 className="problem-title">{problem.title}</h1>
                      <span className={`difficulty-badge ${problem.difficulty}`}>
                        {problem.difficulty}
                      </span>
                      <span className="tag-badge-problem">{problem.tags}</span>
                    </div>

                    <div className="problem-description-text">
                      {problem.description}
                    </div>

                    {problem.visibleTestCases?.length > 0 && (
                      <div className="examples-section">
                        <h3 className="examples-title">Examples</h3>
                        {problem.visibleTestCases.map((tc, idx) => (
                          <div key={idx} className="example-card">
                            <h4>Example {idx + 1}</h4>
                            <div className="example-item">
                              <strong>Input:</strong>
                              <span>{tc.input}</span>
                            </div>
                            <div className="example-item">
                              <strong>Output:</strong>
                              <span>{tc.output}</span>
                            </div>
                            {tc.explanation && (
                              <div className="example-item">
                                <strong>Explanation:</strong>
                                <span>{tc.explanation}</span>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {activeLeftTab === 'editorial' && (
                  <div className="editorial-tab-content">
                    {videoLoading ? (
                      <div className="editorial-loading">
                        <div className="loading-spinner"></div>
                        <p>Loading video editorial...</p>
                      </div>
                    ) : videoEditorial ? (
                      <Editorial
                        secureUrl={videoEditorial.secureUrl}
                        thumbnailUrl={videoEditorial.thumbnailUrl}
                        duration={videoEditorial.duration}
                        problemTitle={problem?.title}
                      />
                    ) : (
                      <div className="editorial-no-video">
                        <div className="no-video-icon">🎬</div>
                        <h3 className="no-video-title">Video Editorial Coming Soon</h3>
                        <p className="no-video-subtitle">
                          We're working on creating a comprehensive video walkthrough for this problem.
                          Check back later!
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {activeLeftTab === 'solutions' && (
                  <SolutionsTab solutions={problem.referenceSolution} />
                )}

                {activeLeftTab === 'submissions' && (
                  <SubmissionHistory problemId={problemId} />
                )}



                {activeLeftTab === 'ai-tutor' && (
                  <ChatAi problem={problem} />
                )}
              </>
            )}
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="problem-right-panel">
          <div className="problem-tabs">
            {['code', 'testcase', 'result', 'code-review'].map(tab => (
              <button
                key={tab}
                className={`problem-tab ${activeRightTab === tab ? 'active' : ''}`}
                onClick={() => setActiveRightTab(tab)}
              >
                {tab === 'testcase' ? 'Test Cases' : tab === 'code-review' ? '🔍 Code Review' : tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {activeRightTab === 'code' && (
            <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
              <div className="language-selector">
                <div className="language-buttons">
                  {['javascript', 'java', 'cpp', 'python'].map(lang => (
                    <button
                      key={lang}
                      className={`lang-button ${selectedLanguage === lang ? 'active' : ''}`}
                      onClick={() => setSelectedLanguage(lang)}
                    >
                      {lang === 'cpp' ? 'C++' : lang === 'javascript' ? 'JavaScript' : lang === 'python' ? 'Python' : 'Java'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="monaco-editor-container">
                <Editor
                  height="100%"
                  width="100%"
                  language={getMonacoLanguage(selectedLanguage)}
                  value={code}
                  onChange={(value) => setCode(value || '')}
                  onMount={handleEditorDidMount}
                  theme="vs-dark"
                  options={{
                    fontSize: 14,
                    fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                    minimap: { enabled: false },
                    scrollBeyondLastLine: false,
                    automaticLayout: true,
                    tabSize: 2,
                    wordWrap: 'on',
                    lineNumbers: 'on',
                    renderLineHighlight: 'line',
                    cursorBlinking: 'smooth',
                    smoothScrolling: true,
                    padding: { top: 16, bottom: 16 },
                  }}
                />
              </div>

              <div className="editor-action-bar">
                <div className="action-left">
                  <button className="console-btn" onClick={() => setActiveRightTab('testcase')}>
                    Console
                  </button>
                </div>
                <div className="action-right">
                  <button
                    className="run-btn"
                    onClick={handleRun}
                    disabled={isRunning || isSubmitting}
                  >
                    {isRunning ? 'Running...' : 'Run'}
                  </button>
                  <button
                    className="submit-btn"
                    onClick={handleSubmitCode}
                    disabled={isRunning || isSubmitting}
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeRightTab === 'testcase' && (
            <div className="results-panel">
              <h3 className="results-title">Test Results</h3>
              {runResult ? (
                <div className={`result-alert ${runResult.success ? 'success' : 'error'}`}>
                  <h4>
                    {runResult.success ? '✅ All Test Cases Passed!' : '❌ Some Tests Failed'}
                  </h4>
                  {runResult.runtime && (
                    <div className="result-stats">
                      <span className="stat-item">
                        <strong>Runtime:</strong> {runResult.runtime} sec
                      </span>
                      <span className="stat-item">
                        <strong>Memory:</strong> {runResult.memory} KB
                      </span>
                    </div>
                  )}
                  {runResult.testCases && (
                    <div className="test-cases-list">
                      {runResult.testCases.map((tc, idx) => (
                        <div 
                          key={idx} 
                          className={`test-case-card ${tc.status_id === 3 ? 'passed' : 'failed'}`}
                        >
                          <div className="test-case-row">
                            <strong>Input:</strong>
                            <span>{tc.stdin}</span>
                          </div>
                          <div className="test-case-row">
                            <strong>Expected:</strong>
                            <span>{tc.expected_output}</span>
                          </div>
                          <div className="test-case-row">
                            <strong>Output:</strong>
                            <span>{tc.stdout}</span>
                          </div>
                          <div className={`test-status ${tc.status_id === 3 ? 'passed' : 'failed'}`}>
                            {tc.status_id === 3 ? '✓ Passed' : '✗ Failed'}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="empty-state-problem">
                  <div className="icon">🧪</div>
                  <p>Click "Run" to test your code</p>
                </div>
              )}
            </div>
          )}

          {activeRightTab === 'result' && (
            <div className="results-panel">
              <h3 className="results-title">Submission Result</h3>
              {submitResult ? (
                <div className={`result-alert ${submitResult.accepted ? 'success' : 'error'}`}>
                  <h4>
                    {submitResult.accepted ? '🎉 Accepted!' : `❌ ${submitResult.error || 'Wrong Answer'}`}
                  </h4>
                  <div className="result-stats">
                    <span className="stat-item">
                      <strong>Test Cases:</strong> {submitResult.passedTestCases}/{submitResult.totalTestCases}
                    </span>
                    {submitResult.runtime && (
                      <span className="stat-item">
                        <strong>Runtime:</strong> {submitResult.runtime} sec
                      </span>
                    )}
                    {submitResult.memory && (
                      <span className="stat-item">
                        <strong>Memory:</strong> {submitResult.memory} KB
                      </span>
                    )}
                  </div>
                </div>
              ) : (
                <div className="empty-state-problem">
                  <div className="icon">🚀</div>
                  <p>Click "Submit" to submit your solution</p>
                </div>
              )}
            </div>
          )}

          {activeRightTab === 'code-review' && (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
              <CodeReview 
                problemId={problemId} 
                code={code} 
                language={selectedLanguage}
                latestSubmissionId={latestSubmissionId || submitResult?.submissionId}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProblemPage;