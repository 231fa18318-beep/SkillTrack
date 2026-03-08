import React from "react";
import SkillCard from "./SkillCard";

function SkillList({ skills, deleteSkill }) {

  if (skills.length === 0) {
    return <p>No skills added yet.</p>;
  }

  return (
    <div>
      <h2>My Skills</h2>

      {skills.map((skill) => (
        <SkillCard
          key={skill.id}
          skill={skill}
          deleteSkill={deleteSkill}
        />
      ))}

    </div>
  );
}

export default SkillList;