import React from "react";
import { useNavigate } from "react-router-dom";
import { Briefcase, Home, RotateCcw } from "lucide-react";
import { useInterview } from "../context/InterviewContext";

const Navbar = () => {
  const navigate = useNavigate();
  const { dispatch } = useInterview();

  const handleReset = () => {
    dispatch({ type: "RESET_INTERVIEW" });
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand" onClick={() => navigate("/")}>
        <Briefcase size={28} />
        <span>AI Interview Pro</span>
      </div>
      <div className="navbar-links">
        <button className="nav-btn" onClick={() => navigate("/")}>
          <Home size={18} />
          Home
        </button>
        <button className="nav-btn" onClick={handleReset}>
          <RotateCcw size={18} />
          New Interview
        </button>
      </div>
    </nav>
  );
};

export default Navbar;