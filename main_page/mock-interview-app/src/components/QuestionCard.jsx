import React from "react";
import { motion } from "framer-motion";
import { HelpCircle, Tag } from "lucide-react";

const QuestionCard = ({ question, category, questionNumber, totalQuestions }) => {
  return (
    <motion.div
      className="question-card"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
    >
      <div className="question-header">
        <div className="question-number">
          <HelpCircle size={20} />
          Question {questionNumber} of {totalQuestions}
        </div>
        <div className="question-category">
          <Tag size={16} />
          {category}
        </div>
      </div>
      <h2 className="question-text">{question}</h2>
      <div className="question-tips">
        <p>💡 Tip: Use the STAR method (Situation, Task, Action, Result) for behavioral questions</p>
      </div>
    </motion.div>
  );
};

export default QuestionCard;