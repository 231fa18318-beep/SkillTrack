import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import AddSkill from "./components/AddSkill";
import SkillList from "./components/SkillList";
import Dashboard from "./components/Dashboard";

import "./App.css";

function App() {

  const [skills, setSkills] = useState(() => {
    const savedSkills = localStorage.getItem("skills");
    return savedSkills ? JSON.parse(savedSkills) : [];
  });

  useEffect(() => {
    localStorage.setItem("skills", JSON.stringify(skills));
  }, [skills]);

  const addSkill = (skill) => {
    setSkills([...skills, skill]);
  };

  const deleteSkill = (id) => {
    setSkills(skills.filter((skill) => skill.id !== id));
  };

  const clearSkills = () => {
    setSkills([]);
  };

  return (
    <Router>

      <div className="container">

        <h1>SkillTrack – Smart Skill Dashboard</h1>

        <nav>
          <Link to="/">Dashboard</Link>
          <Link to="/add">Add Skill</Link>
          <Link to="/skills">Skills</Link>
        </nav>

        <Routes>

          <Route
            path="/"
            element={<Dashboard skills={skills} />}
          />

          <Route
            path="/add"
            element={<AddSkill addSkill={addSkill} />}
          />

          <Route
            path="/skills"
            element={
              <>
                <button onClick={clearSkills}>
                  Clear All Skills
                </button>

                <SkillList
                  skills={skills}
                  deleteSkill={deleteSkill}
                />
              </>
            }
          />

        </Routes>

      </div>

    </Router>
  );
}

export default App;