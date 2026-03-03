import React from "react";
import { Check } from "lucide-react";

const ProgressBar = ({ current, total, answers }) => {
  const progress = ((current + 1) / total) * 100;

  return (
    <div className="progress-container">
      <div className="progress-info">
        <span>
          Question {current + 1} of {total}
        </span>
        <span>{Math.round(progress)}% Complete</span>
      </div>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>
      <div className="progress-dots">
        {answers.map((ans, index) => (
          <div
            key={index}
            className={`progress-dot ${
              index === current
                ? "current"
                : ans.answer
                  ? "answered"
                  : "unanswered"
            }`}
            title={`Question ${index + 1}`}
          >
            {ans.answer && index !== current && <Check size={10} />}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProgressBar;