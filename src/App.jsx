import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Home";
import Journey from "./Journey";
import Letter from "./Letter";

const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-rose-500">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/journey" element={<Journey />} />
          <Route path="/letter" element={<Letter />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
