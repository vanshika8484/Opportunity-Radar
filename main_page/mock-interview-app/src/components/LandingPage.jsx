import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Building2,
  Briefcase,
  ArrowRight,
  Sparkles,
  Target,
  Award,
  Clock,
} from "lucide-react";
import { useInterview } from "../context/InterviewContext";
import { generateQuestions } from "../data/questionsDatabase";

const popularCompanies = [
  "Google",
  "Amazon",
  "TCS",       // Added
  "Infosys",   // Added
  "Microsoft",
  "Wipro",     // Added
  "Meta",
  "Apple",
];

const popularRoles = [
  "Software Engineer",
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "Data Scientist",
  "Product Manager",
  "DevOps Engineer",
  "UI/UX Designer",
];

const LandingPage = () => {
  const navigate = useNavigate();
  const { dispatch } = useInterview();
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [questionCount, setQuestionCount] = useState(10);
  const [error, setError] = useState("");

  const handleStartInterview = () => {
    if (!company.trim() || !role.trim()) {
      setError("Please enter both company name and job role");
      return;
    }

    // Generate questions based on company and role
    const questions = generateQuestions(company, role, questionCount);

    dispatch({
      type: "SET_INTERVIEW_DETAILS",
      payload: { company, role },
    });

    dispatch({
      type: "SET_QUESTIONS",
      payload: questions,
    });

    navigate("/interview");
  };

  const features = [
    {
      icon: <Sparkles size={24} />,
      title: "AI-Powered Questions",
      description: "Get tailored interview questions based on company and role",
    },
    {
      icon: <Target size={24} />,
      title: "Real-time Feedback",
      description: "Receive instant AI evaluation of your answers",
    },
    {
      icon: <Award size={24} />,
      title: "Performance Score",
      description: "Get detailed scores and improvement suggestions",
    },
    {
      icon: <Clock size={24} />,
      title: "Timed Practice",
      description: "Practice under real interview time constraints",
    },
  ];

  return (
    <div className="landing-page">
      <motion.div
        className="hero-section"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="hero-title">
          <span className="gradient-text">AI-Powered</span> Mock Interview
          Platform
        </h1>
        <p className="hero-subtitle">
          Practice interviews for your dream company with intelligent question
          generation and real-time AI feedback
        </p>
      </motion.div>

      <motion.div
        className="input-section"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="input-card">
          <h2>Start Your Mock Interview</h2>

          <div className="input-group">
            <label>
              <Building2 size={20} />
              Company Name
            </label>
            <input
              type="text"
              placeholder="e.g., Google, Amazon, Microsoft..."
              value={company}
              onChange={(e) => {
                setCompany(e.target.value);
                setError("");
              }}
            />
            <div className="quick-select">
              {popularCompanies.slice(0, 4).map((comp) => (
                <button
                  key={comp}
                  className={`chip ${company === comp ? "active" : ""}`}
                  onClick={() => setCompany(comp)}
                >
                  {comp}
                </button>
              ))}
            </div>
          </div>

          <div className="input-group">
            <label>
              <Briefcase size={20} />
              Job Role
            </label>
            <input
              type="text"
              placeholder="e.g., Software Engineer, Product Manager..."
              value={role}
              onChange={(e) => {
                setRole(e.target.value);
                setError("");
              }}
            />
            <div className="quick-select">
              {popularRoles.slice(0, 4).map((r) => (
                <button
                  key={r}
                  className={`chip ${role === r ? "active" : ""}`}
                  onClick={() => setRole(r)}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="input-group">
            <label>Number of Questions</label>
            <div className="question-count-selector">
              {[5, 10, 15, 20].map((count) => (
                <button
                  key={count}
                  className={`count-btn ${questionCount === count ? "active" : ""}`}
                  onClick={() => setQuestionCount(count)}
                >
                  {count}
                </button>
              ))}
            </div>
          </div>

          {error && <div className="error-message">{error}</div>}

          <motion.button
            className="start-btn"
            onClick={handleStartInterview}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Start Interview
            <ArrowRight size={20} />
          </motion.button>
        </div>
      </motion.div>

      <motion.div
        className="features-section"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <h2>Why Choose AI Interview Pro?</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="feature-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
            >
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default LandingPage;