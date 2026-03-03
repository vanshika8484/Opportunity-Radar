import React, { createContext, useContext, useReducer } from "react";

const InterviewContext = createContext();

const initialState = {
  company: "",
  role: "",
  questions: [],
  currentQuestionIndex: 0,
  answers: [],
  isInterviewStarted: false,
  isInterviewCompleted: false,
  startTime: null,
  endTime: null,
};

const interviewReducer = (state, action) => {
  switch (action.type) {
    case "SET_INTERVIEW_DETAILS":
      return {
        ...state,
        company: action.payload.company,
        role: action.payload.role,
      };

    case "SET_QUESTIONS":
      return {
        ...state,
        questions: action.payload,
        answers: action.payload.map((q) => ({
          questionId: q.id,
          question: q.question,
          category: q.category,
          answer: "",
          score: 0,
          feedback: [],
          timeSpent: 0,
        })),
      };

    case "START_INTERVIEW":
      return {
        ...state,
        isInterviewStarted: true,
        startTime: new Date(),
      };

    case "SAVE_ANSWER":
      const updatedAnswers = [...state.answers];
      updatedAnswers[action.payload.index] = {
        ...updatedAnswers[action.payload.index],
        answer: action.payload.answer,
        score: action.payload.score,
        feedback: action.payload.feedback,
        timeSpent: action.payload.timeSpent,
        breakdown: action.payload.breakdown,
      };
      return {
        ...state,
        answers: updatedAnswers,
      };

    case "NEXT_QUESTION":
      return {
        ...state,
        currentQuestionIndex: Math.min(
          state.currentQuestionIndex + 1,
          state.questions.length - 1
        ),
      };

    case "PREVIOUS_QUESTION":
      return {
        ...state,
        currentQuestionIndex: Math.max(state.currentQuestionIndex - 1, 0),
      };

    case "GO_TO_QUESTION":
      return {
        ...state,
        currentQuestionIndex: action.payload,
      };

    case "COMPLETE_INTERVIEW":
      return {
        ...state,
        isInterviewCompleted: true,
        endTime: new Date(),
      };

    case "RESET_INTERVIEW":
      return initialState;

    default:
      return state;
  }
};

export const InterviewProvider = ({ children }) => {
  const [state, dispatch] = useReducer(interviewReducer, initialState);

  return (
    <InterviewContext.Provider value={{ state, dispatch }}>
      {children}
    </InterviewContext.Provider>
  );
};

export const useInterview = () => {
  const context = useContext(InterviewContext);
  if (!context) {
    throw new Error("useInterview must be used within an InterviewProvider");
  }
  return context;
};