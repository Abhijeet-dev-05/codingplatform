import { useState, useEffect, useRef } from "react";
import { Link } from "react-router";
import axiosClient from "../utils/axiosClient";
import ReactMarkdown from "react-markdown";
import {
  ArrowLeft, Play, Clock, Target, Zap, Trophy, Brain,
  ChevronRight, Lightbulb, CheckCircle, XCircle, Loader2,
  RotateCcw, Award, TrendingUp, Sparkles, Timer, Send
} from "lucide-react";
import "./AIInterview.css";

const MODES = [
  { id: "quick", name: "Quick", questions: 5, icon: "⚡", desc: "5 minute warmup" },
  { id: "standard", name: "Standard", questions: 10, icon: "🎯", desc: "Full interview" },
  { id: "marathon", name: "Marathon", questions: 20, icon: "🏆", desc: "Deep dive" },
];

const DIFFICULTIES = [
  { id: "beginner", name: "Beginner", color: "#22c55e", desc: "Freshers & Students" },
  { id: "intermediate", name: "Intermediate", color: "#fbbf24", desc: "1-3 years exp" },
  { id: "expert", name: "Expert", color: "#ef4444", desc: "Senior roles" },
];

// Fallback domains in case API fails
const FALLBACK_DOMAINS = {
  "Languages": [
    { id: "javascript", name: "JavaScript", icon: "🟨" },
    { id: "python", name: "Python", icon: "🐍" },
    { id: "java", name: "Java", icon: "☕" },
    { id: "cpp", name: "C++", icon: "⚡" },
    { id: "typescript", name: "TypeScript", icon: "🔷" },
    { id: "go", name: "Go", icon: "🐹" },
  ],
  "Frontend": [
    { id: "react", name: "React", icon: "⚛️" },
    { id: "angular", name: "Angular", icon: "🅰️" },
    { id: "vue", name: "Vue.js", icon: "💚" },
    { id: "html_css", name: "HTML/CSS", icon: "🎨" },
  ],
  "Backend": [
    { id: "nodejs", name: "Node.js", icon: "💚" },
    { id: "express", name: "Express.js", icon: "🚂" },
    { id: "django", name: "Django", icon: "🐍" },
    { id: "spring", name: "Spring Boot", icon: "🌱" },
  ],
  "Database": [
    { id: "sql", name: "SQL", icon: "🗄️" },
    { id: "mongodb", name: "MongoDB", icon: "🍃" },
    { id: "postgresql", name: "PostgreSQL", icon: "🐘" },
    { id: "redis", name: "Redis", icon: "🔴" },
  ],
  "DevOps": [
    { id: "docker", name: "Docker", icon: "🐳" },
    { id: "kubernetes", name: "Kubernetes", icon: "☸️" },
    { id: "aws", name: "AWS", icon: "☁️" },
    { id: "git", name: "Git", icon: "📚" },
  ],
  "Concepts": [
    { id: "dsa", name: "Data Structures & Algo", icon: "🧮" },
    { id: "system_design", name: "System Design", icon: "🏗️" },
    { id: "oop", name: "OOP", icon: "📦" },
    { id: "dbms", name: "DBMS", icon: "🗃️" },
  ],
  "Job Roles": [
    { id: "frontend_developer", name: "Frontend Dev", icon: "🖥️" },
    { id: "backend_developer", name: "Backend Dev", icon: "⚙️" },
    { id: "fullstack_developer", name: "Full Stack Dev", icon: "🔗" },
    { id: "devops_engineer", name: "DevOps Engineer", icon: "🔧" },
  ],
};

function AIInterview() {
  // State management
  const [phase, setPhase] = useState("setup"); // setup, interview, results
  const [domains, setDomains] = useState({});
  const [selectedDomain, setSelectedDomain] = useState(null);
  const [selectedMode, setSelectedMode] = useState(MODES[1]);
  const [selectedDifficulty, setSelectedDifficulty] = useState(DIFFICULTIES[1]);
  
  // Interview state
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [questionNumber, setQuestionNumber] = useState(0);
  const [userAnswer, setUserAnswer] = useState("");
  const [results, setResults] = useState([]);
  const [previousQuestions, setPreviousQuestions] = useState([]);
  const [totalScore, setTotalScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  
  // UI state
  const [isLoading, setIsLoading] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [currentHint, setCurrentHint] = useState("");
  const [evaluation, setEvaluation] = useState(null);
  const [timer, setTimer] = useState(120);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [summary, setSummary] = useState(null);
  const [startTime, setStartTime] = useState(null);
  
  const answerRef = useRef(null);
  const timerRef = useRef(null);

  // Fetch domains on mount
  useEffect(() => {
    fetchDomains();
  }, []);

  // Timer logic
  useEffect(() => {
    if (isTimerActive && timer > 0) {
      timerRef.current = setInterval(() => {
        setTimer(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            handleSubmitAnswer(); // Auto-submit when time runs out
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [isTimerActive]);

  const fetchDomains = async () => {
    try {
      const response = await axiosClient.get("/interview/domains");
      if (response.data.success && Object.keys(response.data.domains).length > 0) {
        setDomains(response.data.domains);
      } else {
        setDomains(FALLBACK_DOMAINS);
      }
    } catch (error) {
      console.error("Error fetching domains, using fallback:", error);
      setDomains(FALLBACK_DOMAINS);
    }
  };

  const startInterview = async () => {
    setPhase("interview");
    setStartTime(Date.now());
    setQuestionNumber(1);
    await fetchQuestion(1);
  };

  const fetchQuestion = async (qNum) => {
    setIsLoading(true);
    setEvaluation(null);
    setUserAnswer("");
    setShowHint(false);
    setCurrentHint("");
    
    try {
      const response = await axiosClient.post("/interview/question", {
        domain: selectedDomain.id,
        difficulty: selectedDifficulty.id,
        questionNumber: qNum,
        totalQuestions: selectedMode.questions,
        previousQuestions: previousQuestions
      });
      
      if (response.data.success) {
        setCurrentQuestion(response.data.data);
        setPreviousQuestions(prev => [...prev, response.data.data.question]);
        setTimer(120); // 2 minutes per question
        setIsTimerActive(true);
        setTimeout(() => answerRef.current?.focus(), 100);
      }
    } catch (error) {
      console.error("Error fetching question:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmitAnswer = async () => {
    if (!userAnswer.trim() && timer > 0) return;
    
    setIsTimerActive(false);
    setIsLoading(true);
    
    try {
      const response = await axiosClient.post("/interview/evaluate", {
        question: currentQuestion.question,
        userAnswer: userAnswer || "(No answer provided)",
        expectedAnswer: currentQuestion.expectedAnswer,
        keyPoints: currentQuestion.keyPoints,
        domain: selectedDomain.name
      });
      
      if (response.data.success) {
        const evalData = response.data.data;
        // Apply hint penalty
        let finalScore = evalData.score;
        if (hintsUsed > 0 && currentQuestion) {
          finalScore = Math.max(0, finalScore - 3); // -3 points for using hint
        }
        evalData.score = finalScore;
        
        setEvaluation(evalData);
        setTotalScore(prev => prev + finalScore);
        
        if (evalData.isCorrect) {
          setStreak(prev => prev + 1);
        } else {
          setStreak(0);
        }
        
        setResults(prev => [...prev, {
          question: currentQuestion.question,
          userAnswer,
          ...evalData,
          topic: currentQuestion.topic,
          hintsUsed: showHint ? 1 : 0
        }]);
      }
    } catch (error) {
      console.error("Error evaluating answer:", error);
    } finally {
      setIsLoading(false);
      setHintsUsed(0);
    }
  };

  const handleNextQuestion = async () => {
    if (questionNumber >= selectedMode.questions) {
      // Interview complete
      await generateSummary();
      setPhase("results");
    } else {
      const nextQ = questionNumber + 1;
      setQuestionNumber(nextQ);
      await fetchQuestion(nextQ);
    }
  };

  const handleGetHint = async () => {
    setHintsUsed(prev => prev + 1);
    setShowHint(true);
    
    try {
      const response = await axiosClient.post("/interview/hint", {
        question: currentQuestion.question,
        hint: currentQuestion.hint,
        domain: selectedDomain.name
      });
      
      setCurrentHint(response.data.hint || currentQuestion.hint);
    } catch (error) {
      setCurrentHint(currentQuestion.hint);
    }
  };

  const generateSummary = async () => {
    setIsLoading(true);
    try {
      const endTime = Date.now();
      const response = await axiosClient.post("/interview/summary", {
        domain: selectedDomain.name,
        difficulty: selectedDifficulty.id,
        results,
        totalTime: (endTime - startTime) / 1000,
        totalQuestions: selectedMode.questions
      });
      
      if (response.data.success) {
        setSummary(response.data.summary);
      }
    } catch (error) {
      console.error("Error generating summary:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const restartInterview = () => {
    setPhase("setup");
    setCurrentQuestion(null);
    setQuestionNumber(0);
    setUserAnswer("");
    setResults([]);
    setPreviousQuestions([]);
    setTotalScore(0);
    setStreak(0);
    setEvaluation(null);
    setSummary(null);
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  // ==================== RENDER ====================
  
  if (phase === "setup") {
    return (
      <div className="interview-page">
        <header className="interview-header">
          <div className="header-content">
            <Link to="/" className="back-btn">
              <ArrowLeft size={18} /> Back Home
            </Link>
            <div className="header-center">
              <span className="header-icon">🎯</span>
              <h1>AI Mock Interview</h1>
            </div>
          </div>
        </header>

        <div className="setup-container">
          {/* Mode Selection */}
          <section className="setup-section">
            <h2><Zap size={20} /> Select Interview Mode</h2>
            <div className="mode-cards">
              {MODES.map(mode => (
                <button
                  key={mode.id}
                  className={`mode-card ${selectedMode.id === mode.id ? 'active' : ''}`}
                  onClick={() => setSelectedMode(mode)}
                >
                  <span className="mode-icon">{mode.icon}</span>
                  <span className="mode-name">{mode.name}</span>
                  <span className="mode-questions">{mode.questions} Questions</span>
                  <span className="mode-desc">{mode.desc}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Difficulty Selection */}
          <section className="setup-section">
            <h2><Target size={20} /> Select Difficulty</h2>
            <div className="difficulty-cards">
              {DIFFICULTIES.map(diff => (
                <button
                  key={diff.id}
                  className={`difficulty-card ${selectedDifficulty.id === diff.id ? 'active' : ''}`}
                  onClick={() => setSelectedDifficulty(diff)}
                  style={{ '--diff-color': diff.color }}
                >
                  <span className="diff-name">{diff.name}</span>
                  <span className="diff-desc">{diff.desc}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Domain Selection */}
          <section className="setup-section domain-section">
            <h2><Brain size={20} /> Select Domain</h2>
            <div className="domain-categories">
              {Object.entries(domains).map(([category, items]) => (
                <div key={category} className="domain-category">
                  <h3>{category}</h3>
                  <div className="domain-grid">
                    {items.map(domain => (
                      <button
                        key={domain.id}
                        className={`domain-btn ${selectedDomain?.id === domain.id ? 'active' : ''}`}
                        onClick={() => setSelectedDomain(domain)}
                      >
                        <span className="domain-icon">{domain.icon}</span>
                        <span className="domain-name">{domain.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Start Button */}
          <div className="start-section">
            <button 
              className="start-btn"
              onClick={startInterview}
              disabled={!selectedDomain}
            >
              <Play size={22} />
              Start Interview
              <ChevronRight size={20} />
            </button>
            {selectedDomain && (
              <p className="start-info">
                {selectedMode.questions} {selectedDifficulty.name} questions on {selectedDomain.name}
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (phase === "interview") {
    return (
      <div className="interview-page">
        {/* Top Bar */}
        <div className="interview-topbar">
          <div className="topbar-left">
            <span className="domain-badge">
              {selectedDomain.icon} {selectedDomain.name}
            </span>
            <span className="difficulty-badge" style={{ '--diff-color': selectedDifficulty.color }}>
              {selectedDifficulty.name}
            </span>
          </div>
          <div className="topbar-center">
            <span className="question-counter">
              Question {questionNumber} / {selectedMode.questions}
            </span>
          </div>
          <div className="topbar-right">
            <div className="score-display">
              <Trophy size={18} />
              <span>{totalScore} pts</span>
            </div>
            {streak >= 2 && (
              <div className="streak-display">
                🔥 {streak} streak!
              </div>
            )}
          </div>
        </div>

        <div className="interview-main">
          {isLoading && !evaluation ? (
            <div className="loading-state">
              <Loader2 size={48} className="spin" />
              <p>Generating question...</p>
            </div>
          ) : (
            <>
              {/* Timer */}
              <div className={`timer-bar ${timer <= 30 ? 'warning' : ''} ${timer <= 10 ? 'danger' : ''}`}>
                <Timer size={20} />
                <span>{formatTime(timer)}</span>
                <div className="timer-progress" style={{ width: `${(timer / 120) * 100}%` }}></div>
              </div>

              {/* Question Card */}
              <div className="question-card">
                {currentQuestion?.topic && (
                  <span className="topic-tag">{currentQuestion.topic}</span>
                )}
                <h2 className="question-text">{currentQuestion?.question}</h2>
                {currentQuestion?.companyRelevance && (
                  <p className="company-relevance">💼 {currentQuestion.companyRelevance}</p>
                )}
              </div>

              {/* Answer Section */}
              {!evaluation ? (
                <div className="answer-section">
                  <textarea
                    ref={answerRef}
                    className="answer-input"
                    value={userAnswer}
                    onChange={(e) => setUserAnswer(e.target.value)}
                    placeholder="Type your answer here... Be detailed and explain your reasoning."
                    disabled={isLoading}
                  />
                  
                  <div className="answer-actions">
                    <button 
                      className="hint-btn"
                      onClick={handleGetHint}
                      disabled={showHint || isLoading}
                    >
                      <Lightbulb size={18} />
                      {showHint ? 'Hint Used (-3 pts)' : 'Get Hint (-3 pts)'}
                    </button>
                    
                    <button 
                      className="submit-btn"
                      onClick={handleSubmitAnswer}
                      disabled={isLoading || !userAnswer.trim()}
                    >
                      {isLoading ? <Loader2 size={18} className="spin" /> : <Send size={18} />}
                      Submit Answer
                    </button>
                  </div>

                  {/* Hint Display */}
                  {showHint && currentHint && (
                    <div className="hint-card">
                      <Lightbulb size={20} />
                      <p>{currentHint}</p>
                    </div>
                  )}
                </div>
              ) : (
                /* Evaluation Section */
                <div className={`evaluation-card ${evaluation.isCorrect ? 'correct' : 'incorrect'}`}>
                  <div className="eval-header">
                    {evaluation.isCorrect ? (
                      <>
                        <CheckCircle size={32} />
                        <span>Correct! +{evaluation.score} points</span>
                      </>
                    ) : (
                      <>
                        <XCircle size={32} />
                        <span>Not quite right. {evaluation.score > 0 ? `+${evaluation.score} points` : 'No points'}</span>
                      </>
                    )}
                  </div>
                  
                  <div className="eval-content">
                    <div className="eval-section">
                      <h4>Your Answer:</h4>
                      <p>{userAnswer || "(No answer provided)"}</p>
                    </div>
                    
                    <div className="eval-section">
                      <h4>Correct Answer:</h4>
                      <p>{evaluation.correctAnswer}</p>
                    </div>
                    
                    <div className="eval-section">
                      <h4>Feedback:</h4>
                      <p>{evaluation.feedback}</p>
                    </div>

                    {evaluation.improvement && (
                      <div className="eval-section improvement">
                        <h4>💡 How to improve:</h4>
                        <p>{evaluation.improvement}</p>
                      </div>
                    )}
                  </div>

                  <button className="next-btn" onClick={handleNextQuestion}>
                    {questionNumber >= selectedMode.questions ? (
                      <>View Results <Award size={20} /></>
                    ) : (
                      <>Next Question <ChevronRight size={20} /></>
                    )}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    );
  }

  if (phase === "results") {
    return (
      <div className="interview-page results-page">
        <div className="results-container">
          {isLoading ? (
            <div className="loading-state">
              <Loader2 size={48} className="spin" />
              <p>Generating your interview summary...</p>
            </div>
          ) : summary && (
            <>
              {/* Score Card */}
              <div className="results-score-card">
                <div className="score-circle">
                  <span className="score-value">{summary.percentage}%</span>
                  <span className="score-grade">Grade: {summary.grade}</span>
                </div>
                <div className="score-details">
                  <h1>Interview Complete! 🎉</h1>
                  <p>{selectedDomain.icon} {selectedDomain.name} • {selectedDifficulty.name}</p>
                  <div className="score-stats">
                    <div className="stat">
                      <span className="stat-value">{summary.totalScore}/{summary.maxScore}</span>
                      <span className="stat-label">Points</span>
                    </div>
                    <div className="stat">
                      <span className="stat-value">{summary.correctCount}/{summary.totalQuestions}</span>
                      <span className="stat-label">Correct</span>
                    </div>
                    <div className="stat">
                      <span className="stat-value">{Math.round(summary.totalTime / 60)}m</span>
                      <span className="stat-label">Time</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* AI Advice */}
              <div className="advice-card">
                <h3><Sparkles size={20} /> AI Feedback</h3>
                <ReactMarkdown>{summary.advice}</ReactMarkdown>
              </div>

              {/* Weak Topics */}
              {summary.weakTopics?.length > 0 && (
                <div className="weak-topics-card">
                  <h3><TrendingUp size={20} /> Areas to Improve</h3>
                  <div className="topic-tags">
                    {summary.weakTopics.map((topic, idx) => (
                      <span key={idx} className="weak-topic">{topic}</span>
                    ))}
                  </div>
                </div>
              )}

              {/* Question Review */}
              <div className="questions-review">
                <h3>📝 Question Review</h3>
                {results.map((result, idx) => (
                  <div key={idx} className={`review-item ${result.isCorrect ? 'correct' : 'incorrect'}`}>
                    <div className="review-header">
                      <span className="review-num">Q{idx + 1}</span>
                      <span className="review-score">+{result.score} pts</span>
                      {result.isCorrect ? <CheckCircle size={18} /> : <XCircle size={18} />}
                    </div>
                    <p className="review-question">{result.question}</p>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div className="results-actions">
                <button className="retry-btn" onClick={restartInterview}>
                  <RotateCcw size={20} /> Try Again
                </button>
                <Link to="/" className="home-btn">
                  Back to Home
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  return null;
}

export default AIInterview;
