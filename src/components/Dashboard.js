import React from "react";

function Dashboard({ skills }) {

  const totalSkills = skills.length;

  const completedSkills = skills.filter(
    (skill) => skill.progress === 100
  ).length;

  const totalProgress = skills.reduce(
    (sum, skill) => sum + skill.progress,
    0
  );

  const averageProgress =
    totalSkills === 0 ? 0 : Math.round(totalProgress / totalSkills);

  let message = "";

  if (averageProgress >= 80) {
    message = "🚀 You are ready for placements!";
  } 
  else if (averageProgress >= 50) {
    message = "💡 Keep improving your skills!";
  } 
  else {
    message = "📚 Time to focus on learning!";
  }

  return (
    <div className="dashboard">

      <div className="dashboard-cards">

        <div className="card">
          <h3>Total Skills</h3>
          <p>{totalSkills}</p>
        </div>

        <div className="card">
          <h3>Completed</h3>
          <p>{completedSkills}</p>
        </div>

        <div className="card">
          <h3>Average Progress</h3>
          <p>{averageProgress}%</p>
        </div>

      </div>

      <div className="message">
        {message}
      </div>

    </div>
  );
}

export default Dashboard;