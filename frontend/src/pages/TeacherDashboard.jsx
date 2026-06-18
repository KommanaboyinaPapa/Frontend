import { useEffect, useState } from "react";
import API from "../Services/api";

function TeacherDashboard() {
  const [polls, setPolls] = useState([]);

  useEffect(() => {
    fetchPolls();
  }, []);

  const fetchPolls = async () => {
    try {
      const response = await API.get("/api/polls");
      setPolls(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container">
      <h1>Teacher Dashboard</h1>

      <button>Create Poll</button>

      <h2>All Polls</h2>

      {polls.map((poll) => (
        <div className="card" key={poll.id}>
          <h3>{poll.question}</h3>
          <p>
            Status:
            {poll.active ? " Active" : " Inactive"}
          </p>
        </div>
      ))}
    </div>
  );
}

export default TeacherDashboard;