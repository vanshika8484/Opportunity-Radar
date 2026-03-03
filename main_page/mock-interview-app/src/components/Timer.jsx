import React, { useState, useEffect, useCallback } from "react";
import { Clock, AlertTriangle } from "lucide-react";

const Timer = ({ duration, onTimeUp, isActive }) => {
  const [timeLeft, setTimeLeft] = useState(duration);
  const [isWarning, setIsWarning] = useState(false);

  useEffect(() => {
    setTimeLeft(duration);
    setIsWarning(false);
  }, [duration]);

  useEffect(() => {
    if (!isActive) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          onTimeUp && onTimeUp();
          return 0;
        }
        if (prev <= 30) {
          setIsWarning(true);
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isActive, onTimeUp]);

  const formatTime = useCallback((seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  }, []);

  const percentage = (timeLeft / duration) * 100;

  return (
    <div className={`timer ${isWarning ? "warning" : ""}`}>
      <div className="timer-circle">
        <svg viewBox="0 0 100 100">
          <circle
            className="timer-bg"
            cx="50"
            cy="50"
            r="45"
            fill="none"
            strokeWidth="8"
          />
          <circle
            className="timer-progress"
            cx="50"
            cy="50"
            r="45"
            fill="none"
            strokeWidth="8"
            strokeDasharray={`${percentage * 2.83} 283`}
            transform="rotate(-90 50 50)"
          />
        </svg>
        <div className="timer-content">
          {isWarning ? (
            <AlertTriangle size={16} className="warning-icon" />
          ) : (
            <Clock size={16} />
          )}
          <span className="timer-text">{formatTime(timeLeft)}</span>
        </div>
      </div>
    </div>
  );
};

export default Timer;