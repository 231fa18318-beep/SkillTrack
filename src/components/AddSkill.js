import React, { useState } from "react";

function AddSkill({ addSkill }) {

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [progress, setProgress] = useState("");
  const [priority, setPriority] = useState("Medium");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !category) {
      alert("Please enter skill and category");
      return;
    }

    const newSkill = {
      id: Date.now(),
      name,
      category,
      progress: Number(progress),
      priority,
      date: new Date().toLocaleDateString()
    };

    addSkill(newSkill);

    setName("");
    setCategory("");
    setProgress("");
  };

  return (
    <div>

      <h2>Add Skill</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Skill Name"
          value={name}
          onChange={(e)=>setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e)=>setCategory(e.target.value)}
        />

        <input
          type="number"
          placeholder="Progress %"
          value={progress}
          onChange={(e)=>setProgress(e.target.value)}
        />

        <select
          value={priority}
          onChange={(e)=>setPriority(e.target.value)}
        >
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <button type="submit">Add Skill</button>

      </form>

    </div>
  );
}

export default AddSkill;