import { useEffect, useState } from "react";
import API from "../services/api";

function StudentDashboard() {
  const [polls, setPolls] = useState([]);
  const [studentName, setStudentName] = useState("");

  useEffect(() => {
    getActivePolls();
  }, []);

  const getActivePolls = async () => {
    const response = await API.get("/api/polls/active");
    setPolls(response.data);
  };

  const submitVote = async (pollId, answer) => {
    if (!studentName) {
      alert("Please enter your name");
      return;
    }

    try {
      await API.post("/vote", {
        pollId,
        studentName,
        answer,
      });

      alert("Vote submitted successfully");
    } catch (error) {
      alert("Already voted or error occurred");
    }
  };

  return (
    <div className="container">
      <h1>Student Dashboard</h1>

      <input
        type="text"
        placeholder="Enter Your Name"
        onChange={(e) => setStudentName(e.target.value)}
      />

      <h2>Active Polls</h2>

      {polls.length === 0 ? (
        <p>No active polls available</p>
      ) : (
        polls.map((poll) => (
          <div className="poll-card" key={poll.id}>
            <h3>{poll.question}</h3>

            <button onClick={() => submitVote(poll.id, "YES")}>YES</button>
            <button onClick={() => submitVote(poll.id, "NO")}>NO</button>
          </div>
        ))
      )}
    </div>
  );
}

export default StudentDashboard;