import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Trophy,
  Target,
  TrendingUp,
  Award,
  RotateCcw,
  Download,
  Share2,
  CheckCircle,
  XCircle,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useInterview } from "../context/InterviewContext";
import { calculateOverallScore, getPerformanceLevel } from "../utils/aiScoring";

const ResultsPage = () => {
  const navigate = useNavigate();
  const { state, dispatch } = useInterview();
  const [results, setResults] = useState(null);
  const [expandedQuestion, setExpandedQuestion] = useState(null);

  const { answers, company, role, questions, startTime, endTime } = state;

  useEffect(() => {
    if (answers.length === 0) {
      navigate("/");
      return;
    }

    const overallResults = calculateOverallScore(answers);
    setResults(overallResults);
  }, [answers, navigate]);

  const handleRetry = () => {
    dispatch({ type: "RESET_INTERVIEW" });
    navigate("/");
  };

  const handleDownloadReport = () => {
    // Generate a simple text report
    let report = `AI Interview Pro - Interview Report\n`;
    report += `=====================================\n\n`;
    report += `Company: ${company}\n`;
    report += `Role: ${role}\n`;
    report += `Date: ${new Date().toLocaleDateString()}\n`;
    report += `Overall Score: ${results?.totalScore}/100 (Grade: ${results?.grade})\n\n`;
    report += `Questions & Answers:\n`;
    report += `--------------------\n\n`;

    answers.forEach((ans, index) => {
      report += `Q${index + 1}: ${ans.question}\n`;
      report += `Category: ${ans.category}\n`;
      report += `Your Answer: ${ans.answer || "Not answered"}\n`;
      report += `Score: ${ans.score}/100\n\n`;
    });

    report += `\nRecommendations:\n`;
    results?.recommendations?.forEach((rec, index) => {
      report += `${index + 1}. ${rec}\n`;
    });

    const blob = new Blob([report], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `interview-report-${company}-${role}.txt`;
    a.click();
  };

  if (!results) {
    return (
      <div className="loading-screen">
        <div className="loader"></div>
        <p>Calculating your results...</p>
      </div>
    );
  }

  const performanceLevel = getPerformanceLevel(results.totalScore);
  const interviewDuration = Math.round(
    (new Date(endTime) - new Date(startTime)) / 60000
  );

  return (
    <div className="results-page">
      <motion.div
        className="results-header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1>Interview Complete!</h1>
        <p>
          {company} - {role}
        </p>
      </motion.div>

      <div className="results-grid">
        {/* Score Card */}
        <motion.div
          className="score-card main-score"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="score-circle">
            <svg viewBox="0 0 100 100">
              <circle
                className="score-bg"
                cx="50"
                cy="50"
                r="45"
                fill="none"
                strokeWidth="10"
              />
              <motion.circle
                className="score-progress"
                cx="50"
                cy="50"
                r="45"
                fill="none"
                strokeWidth="10"
                strokeDasharray="283"
                strokeDashoffset={283 - (results.totalScore / 100) * 283}
                transform="rotate(-90 50 50)"
                initial={{ strokeDashoffset: 283 }}
                animate={{
                  strokeDashoffset: 283 - (results.totalScore / 100) * 283,
                }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                style={{ stroke: performanceLevel.color }}
              />
            </svg>
            <div className="score-content">
              <motion.span
                className="score-number"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                {results.totalScore}
              </motion.span>
              <span className="score-label">out of 100</span>
            </div>
          </div>
          <div className="grade-badge" style={{ background: performanceLevel.color }}>
            Grade: {results.grade}
          </div>
          <p className="performance-level">{performanceLevel.level}</p>
          <p className="score-summary">{results.summary}</p>
        </motion.div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <motion.div
            className="stat-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Trophy size={24} className="stat-icon" />
            <div className="stat-info">
              <span className="stat-value">{results.questionsAnswered}</span>
              <span className="stat-label">Questions Answered</span>
            </div>
          </motion.div>

          <motion.div
            className="stat-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Target size={24} className="stat-icon" />
            <div className="stat-info">
              <span className="stat-value">{results.completionRate}%</span>
              <span className="stat-label">Completion Rate</span>
            </div>
          </motion.div>

          <motion.div
            className="stat-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <TrendingUp size={24} className="stat-icon" />
            <div className="stat-info">
              <span className="stat-value">{interviewDuration} min</span>
              <span className="stat-label">Total Time</span>
            </div>
          </motion.div>
        </div>

        {/* Category Scores */}
        <motion.div
          className="category-scores"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h3>
            <Award size={20} />
            Performance by Category
          </h3>
          <div className="category-list">
            {Object.entries(results.categoryScores).map(([category, data]) => (
              <div key={category} className="category-item">
                <div className="category-header">
                  <span className="category-name">{category}</span>
                  <span className="category-score">{data.average}/100</span>
                </div>
                <div className="category-bar">
                  <motion.div
                    className="category-fill"
                    initial={{ width: 0 }}
                    animate={{ width: `${data.average}%` }}
                    transition={{ duration: 1, delay: 0.8 }}
                    style={{
                      background: getPerformanceLevel(data.average).color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Recommendations */}
        <motion.div
          className="recommendations"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <h3>📈 Recommendations for Improvement</h3>
          <ul>
            {results.recommendations.map((rec, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
              >
                {rec}
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Detailed Answers */}
        <motion.div
          className="detailed-answers"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <h3>📝 Detailed Review</h3>
          <div className="answers-list">
            {answers.map((ans, index) => (
              <div
                key={index}
                className={`answer-review ${expandedQuestion === index ? "expanded" : ""}`}
              >
                <div
                  className="answer-header"
                  onClick={() =>
                    setExpandedQuestion(expandedQuestion === index ? null : index)
                  }
                >
                  <div className="answer-info">
                    <span className="question-num">Q{index + 1}</span>
                    <span className="question-preview">
                      {ans.question.substring(0, 50)}...
                    </span>
                  </div>
                  <div className="answer-meta">
                    <span
                      className={`score-pill ${ans.score >= 70 ? "good" : ans.score >= 50 ? "average" : "poor"}`}
                    >
                      {ans.score}/100
                    </span>
                    {ans.answer ? (
                      <CheckCircle size={18} className="answered-icon" />
                    ) : (
                      <XCircle size={18} className="skipped-icon" />
                    )}
                    {expandedQuestion === index ? (
                      <ChevronUp size={18} />
                    ) : (
                      <ChevronDown size={18} />
                    )}
                  </div>
                </div>
                {expandedQuestion === index && (
                  <motion.div
                    className="answer-details"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                  >
                    <div className="detail-section">
                      <h4>Question:</h4>
                      <p>{ans.question}</p>
                    </div>
                    <div className="detail-section">
                      <h4>Your Answer:</h4>
                      <p>{ans.answer || "Question was skipped"}</p>
                    </div>
                    {ans.feedback && ans.feedback.length > 0 && (
                      <div className="detail-section">
                        <h4>Feedback:</h4>
                        <ul>
                          {ans.feedback.map((fb, i) => (
                            <li key={i}>{fb}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Action Buttons */}
      <motion.div
        className="results-actions"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        <button className="btn btn-primary" onClick={handleRetry}>
          <RotateCcw size={20} />
          Start New Interview
        </button>
        <button className="btn btn-secondary" onClick={handleDownloadReport}>
          <Download size={20} />
          Download Report
        </button>
        <button
          className="btn btn-outline"
          onClick={() => {
            navigator.share?.({
              title: "My Interview Results",
              text: `I scored ${results.totalScore}/100 in my ${role} interview practice for ${company}!`,
              url: window.location.href,
            });
          }}
        >
          <Share2 size={20} />
          Share Results
        </button>
      </motion.div>
    </div>
  );
};

export default ResultsPage;