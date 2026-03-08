import React from "react";

function SkillCard({ skill, deleteSkill }) {

  let status="";
  let color="";

  if(skill.progress>=80){
    status="Advanced";
    color="#28a745";
  }
  else if(skill.progress>=50){
    status="Intermediate";
    color="#ffc107";
  }
  else{
    status="Beginner";
    color="#dc3545";
  }

  return(

    <div className="skill-card">

      <h3>{skill.name}</h3>

      <p>Category: {skill.category}</p>

      <p>Priority: {skill.priority}</p>

      <p>Added: {skill.date}</p>

      <p>Level: {status}</p>

      <div className="progress-bar">

        <div
          className="progress"
          style={{
            width:`${skill.progress}%`,
            backgroundColor:color
          }}
        ></div>

      </div>

      <button onClick={()=>deleteSkill(skill.id)}>
        Delete
      </button>

    </div>
  )
}

export default SkillCard