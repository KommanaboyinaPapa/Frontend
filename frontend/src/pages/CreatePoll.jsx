import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function CreatePoll() {
  const [question, setQuestion] = useState("");
  const navigate = useNavigate();

  const createPoll = async () => {
    if (!question) {
      alert("Enter poll question");
      return;
    }

    await API.post("/api/polls/create", {
      question,
      active: true,
    });

    alert("Poll created successfully");
    navigate("/teacher-dashboard");
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Create Poll</h1>

        <input
          type="text"
          placeholder="Enter Poll Question"
          onChange={(e) => setQuestion(e.target.value)}
        />

        <button onClick={createPoll}>Create</button>
      </div>
    </div>
  );
}

export default CreatePoll;