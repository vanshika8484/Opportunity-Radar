import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Send,
  Mic,
  MicOff,
  SkipForward,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { useInterview } from "../context/InterviewContext";
import { calculateAnswerScore } from "../utils/aiScoring";
import QuestionCard from "./QuestionCard";
import Timer from "./Timer";
import ProgressBar from "./ProgressBar";

const InterviewPage = () => {
  const navigate = useNavigate();
  const { state, dispatch } = useInterview();
  const [currentAnswer, setCurrentAnswer] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [currentFeedback, setCurrentFeedback] = useState(null);
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());
  const textareaRef = useRef(null);

  const { questions, currentQuestionIndex, answers, company, role } = state;

  useEffect(() => {
    if (questions.length === 0) {
      navigate("/");
      return;
    }

    if (!state.isInterviewStarted) {
      dispatch({ type: "START_INTERVIEW" });
    }
  }, [questions, navigate, dispatch, state.isInterviewStarted]);

  useEffect(() => {
    // Load existing answer when navigating between questions
    if (answers[currentQuestionIndex]) {
      setCurrentAnswer(answers[currentQuestionIndex].answer || "");
    }
    setShowFeedback(false);
    setCurrentFeedback(null);
    setQuestionStartTime(Date.now());
  }, [currentQuestionIndex, answers]);

  const handleSubmitAnswer = () => {
    if (!currentAnswer.trim()) {
      return;
    }

    const timeSpent = Math.round((Date.now() - questionStartTime) / 1000);
    const scoreResult = calculateAnswerScore(
      currentAnswer,
      questions[currentQuestionIndex].category
    );

    dispatch({
      type: "SAVE_ANSWER",
      payload: {
        index: currentQuestionIndex,
        answer: currentAnswer,
        score: scoreResult.score,
        feedback: scoreResult.feedback,
        breakdown: scoreResult.breakdown,
        timeSpent,
      },
    });

    setCurrentFeedback(scoreResult);
    setShowFeedback(true);
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      dispatch({ type: "NEXT_QUESTION" });
      setCurrentAnswer("");
    } else {
      handleFinishInterview();
    }
  };

  const handlePreviousQuestion = () => {
    dispatch({ type: "PREVIOUS_QUESTION" });
  };

  const handleSkipQuestion = () => {
    handleNextQuestion();
  };

  const handleFinishInterview = () => {
    dispatch({ type: "COMPLETE_INTERVIEW" });
    navigate("/results");
  };

  const handleTimeUp = () => {
    if (currentAnswer.trim()) {
      handleSubmitAnswer();
    }
    // Auto-move to next question after time up
    setTimeout(() => {
      handleNextQuestion();
    }, 2000);
  };

  const toggleRecording = () => {
    if (!isRecording) {
      // Start speech recognition
      if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
        const SpeechRecognition =
          window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;

        recognition.onresult = (event) => {
          let transcript = "";
          for (let i = event.resultIndex; i < event.results.length; i++) {
            transcript += event.results[i][0].transcript;
          }
          setCurrentAnswer((prev) => prev + " " + transcript);
        };

        recognition.start();
        setIsRecording(true);

        recognition.onend = () => {
          setIsRecording(false);
        };
      } else {
        alert("Speech recognition is not supported in your browser");
      }
    }
  };

  if (questions.length === 0) {
    return null;
  }

  const currentQuestion = questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  return (
    <div className="interview-page">
      <div className="interview-header">
        <div className="interview-info">
          <h2>
            Interview for <span className="highlight">{role}</span>
          </h2>
          <p>
            at <span className="highlight">{company}</span>
          </p>
        </div>
        <Timer
          duration={currentQuestion.timeLimit}
          onTimeUp={handleTimeUp}
          isActive={!showFeedback}
        />
      </div>

      <ProgressBar
        current={currentQuestionIndex}
        total={questions.length}
        answers={answers}
      />

      <div className="interview-content">
        <AnimatePresence mode="wait">
          <QuestionCard
            key={currentQuestionIndex}
            question={currentQuestion.question}
            category={currentQuestion.category}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={questions.length}
          />
        </AnimatePresence>

        <div className="answer-section">
          <div className="answer-header">
            <h3>Your Answer</h3>
            <button
              className={`record-btn ${isRecording ? "recording" : ""}`}
              onClick={toggleRecording}
              title={isRecording ? "Stop Recording" : "Start Voice Input"}
            >
              {isRecording ? <MicOff size={20} /> : <Mic size={20} />}
              {isRecording ? "Stop" : "Voice"}
            </button>
          </div>
          <textarea
            ref={textareaRef}
            className="answer-textarea"
            placeholder="Type your answer here... Be specific and use examples from your experience."
            value={currentAnswer}
            onChange={(e) => setCurrentAnswer(e.target.value)}
            disabled={showFeedback}
          />
          <div className="word-count">
            {currentAnswer.split(/\s+/).filter(Boolean).length} words
          </div>
        </div>

        {showFeedback && currentFeedback && (
          <motion.div
            className="feedback-section"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="feedback-header">
              <h3>AI Feedback</h3>
              <div
                className={`score-badge ${currentFeedback.score >= 70 ? "good" : currentFeedback.score >= 50 ? "average" : "poor"}`}
              >
                Score: {currentFeedback.score}/100
              </div>
            </div>

            <div className="score-breakdown">
              <div className="breakdown-item">
                <span>Content</span>
                <div className="breakdown-bar">
                  <div
                    className="breakdown-fill"
                    style={{ width: `${currentFeedback.breakdown.content}%` }}
                  />
                </div>
                <span>{currentFeedback.breakdown.content}/40</span>
              </div>
              <div className="breakdown-item">
                <span>Structure</span>
                <div className="breakdown-bar">
                  <div
                    className="breakdown-fill"
                    style={{
                      width: `${(currentFeedback.breakdown.structure / 35) * 100}%`,
                    }}
                  />
                </div>
                <span>{currentFeedback.breakdown.structure}/35</span>
              </div>
              <div className="breakdown-item">
                <span>Relevance</span>
                <div className="breakdown-bar">
                  <div
                    className="breakdown-fill"
                    style={{
                      width: `${(currentFeedback.breakdown.relevance / 25) * 100}%`,
                    }}
                  />
                </div>
                <span>{currentFeedback.breakdown.relevance}/25</span>
              </div>
            </div>

            <div className="feedback-points">
              {currentFeedback.feedback.map((point, index) => (
                <div key={index} className="feedback-point">
                  {index === 0 ? (
                    <CheckCircle size={16} className="icon-success" />
                  ) : (
                    <AlertCircle size={16} className="icon-info" />
                  )}
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        <div className="action-buttons">
          <button
            className="btn btn-secondary"
            onClick={handlePreviousQuestion}
            disabled={currentQuestionIndex === 0}
          >
            <ChevronLeft size={20} />
            Previous
          </button>

          {!showFeedback ? (
            <>
              <button className="btn btn-outline" onClick={handleSkipQuestion}>
                <SkipForward size={20} />
                Skip
              </button>
              <button
                className="btn btn-primary"
                onClick={handleSubmitAnswer}
                disabled={!currentAnswer.trim()}
              >
                <Send size={20} />
                Submit Answer
              </button>
            </>
          ) : (
            <button className="btn btn-primary" onClick={handleNextQuestion}>
              {isLastQuestion ? "Finish Interview" : "Next Question"}
              <ChevronRight size={20} />
            </button>
          )}
        </div>

        {currentQuestionIndex === questions.length - 1 && !showFeedback && (
          <button className="finish-btn" onClick={handleFinishInterview}>
            <CheckCircle size={20} />
            Finish Interview Early
          </button>
        )}
      </div>
    </div>
  );
};

export default InterviewPage;