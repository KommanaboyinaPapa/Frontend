import { useEffect, useState } from "react";
import "./App.css";

const API = "https://studentpollingsystem.onrender.com";

function App() {
  const [page, setPage] = useState("login");
  const [role, setRole] = useState("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [polls, setPolls] = useState([]);
  const [question, setQuestion] = useState("");
  const [expiryTime, setExpiryTime] = useState("");
  const [studentName, setStudentName] = useState("");
  const [result, setResult] = useState(null);
  const [voters, setVoters] = useState([]);

  const login = async () => {
    const url =
      role === "student"
        ? "/api/auth/student/login"
        : "/api/auth/teacher/login";

    const res = await fetch(API + url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (res.ok) {
      alert("Login Successful");
      role === "student" ? setPage("student") : setPage("teacher");
    } else {
      alert("Login Failed");
    }
  };

  const loadPolls = async () => {
    const res = await fetch(API + "/api/polls");
    setPolls(await res.json());
  };

  const loadActivePolls = async () => {
    const res = await fetch(API + "/api/polls/active");
    setPolls(await res.json());
  };

  const createPoll = async () => {
    if (!question) {
      alert("Enter poll question");
      return;
    }

    await fetch(API + "/api/polls/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        question,
        active: true,
        expiryTime,
      }),
    });

    alert("Poll Created");
    setQuestion("");
    setExpiryTime("");
    loadPolls();
    setPage("teacher");
  };

  const submitVote = async (pollId, answer) => {
    if (!studentName) {
      alert("Enter your name");
      return;
    }

    const res = await fetch(API + "/vote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pollId, studentName, answer }),
    });

    const msg = await res.text();
    alert(msg);
  };

  const showResults = async (pollId) => {
    const res = await fetch(API + "/vote/results/" + pollId);
    setResult(await res.json());

    const votersRes = await fetch(API + "/vote/poll/" + pollId);
    setVoters(await votersRes.json());

    setPage("results");
  };

  const deactivatePoll = async (id) => {
    await fetch(API + "/api/polls/deactivate/" + id, {
      method: "PUT",
    });

    alert("Poll Deactivated");
    loadPolls();
  };

  const deletePoll = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this poll?"
    );

    if (!confirmDelete) return;

    await fetch(API + "/api/polls/" + id, {
      method: "DELETE",
    });

    alert("Poll Deleted Successfully");
    loadPolls();
  };

  const formatExpiry = (expiry) => {
    if (!expiry) return "No expiry";
    return expiry.replace("T", " ");
  };

  useEffect(() => {
    if (page === "teacher") loadPolls();
    if (page === "student") loadActivePolls();
  }, [page]);

  if (page === "login") {
    return (
      <div className="container">
        <div className="card">
          <h1>Student Polling System</h1>

          <select value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="student">Student Login</option>
            <option value="teacher">Teacher Login</option>
          </select>

          <input
            type="email"
            placeholder="Enter Email"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button onClick={login}>Login</button>
        </div>
      </div>
    );
  }

  if (page === "teacher") {
    return (
      <div className="container">
        <h1>Teacher Dashboard</h1>

        <button onClick={() => setPage("create")}>Create Poll</button>
        <button onClick={() => setPage("login")}>Logout</button>

        <h2>All Polls</h2>

        {polls.map((poll) => (
          <div className="poll-card" key={poll.id}>
            <h3>{poll.question}</h3>
            <p>Status: {poll.active ? "Active" : "Inactive"}</p>
            <p>Expiry: {formatExpiry(poll.expiryTime)}</p>

            <button onClick={() => showResults(poll.id)}>Results</button>
            <button onClick={() => deactivatePoll(poll.id)}>Deactivate</button>
            <button onClick={() => deletePoll(poll.id)}>Delete</button>
          </div>
        ))}
      </div>
    );
  }

  if (page === "create") {
    return (
      <div className="container">
        <div className="card">
          <h1>Create Poll</h1>

          <input
            type="text"
            placeholder="Enter Poll Question"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />

          <input
            type="datetime-local"
            value={expiryTime}
            onChange={(e) => setExpiryTime(e.target.value)}
          />

          <button onClick={createPoll}>Create</button>
          <button onClick={() => setPage("teacher")}>Back</button>
        </div>
      </div>
    );
  }

  if (page === "student") {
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
              <p>Expiry: {formatExpiry(poll.expiryTime)}</p>

              <button onClick={() => submitVote(poll.id, "YES")}>YES</button>
              <button onClick={() => submitVote(poll.id, "NO")}>NO</button>
              <button onClick={() => showResults(poll.id)}>View Results</button>
            </div>
          ))
        )}

        <button onClick={() => setPage("login")}>Logout</button>
      </div>
    );
  }

  if (page === "results") {
    return (
      <div className="container">
        <h1>Poll Results</h1>

        <div className="card">
          <h2>Total Votes: {result?.totalVotes}</h2>
          <p>YES Votes: {result?.yesVotes}</p>
          <p>NO Votes: {result?.noVotes}</p>
          <p>YES Percentage: {result?.yesPercentage}%</p>
          <p>NO Percentage: {result?.noPercentage}%</p>
        </div>

        <div className="card">
          <h2>Voters List</h2>

          {voters.length === 0 ? (
            <p>No voters yet</p>
          ) : (
            voters.map((vote) => (
              <p key={vote.id}>
                {vote.studentName} voted {vote.answer}
              </p>
            ))
          )}
        </div>

        <button onClick={() => setPage(role === "teacher" ? "teacher" : "student")}>
          Back
        </button>
      </div>
    );
  }
}

export default App;