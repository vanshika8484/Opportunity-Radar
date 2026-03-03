import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { InterviewProvider } from "./context/InterviewContext";
import Navbar from "./components/Navbar";
import LandingPage from "./components/LandingPage";
import InterviewPage from "./components/InterviewPage";
import ResultsPage from "./components/ResultsPage";
import "./App.css";

function App() {
  return (
    <InterviewProvider>
      <Router>
        <div className="app">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/interview" element={<InterviewPage />} />
              <Route path="/results" element={<ResultsPage />} />
            </Routes>
          </main>
        </div>
      </Router>
    </InterviewProvider>
  );
}

export default App;