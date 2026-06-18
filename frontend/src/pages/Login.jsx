import { useState } from "react";
import API from "../Services/api";

function Login() {
  const [role, setRole] = useState("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const url =
        role === "student"
          ? "/api/auth/student/login"
          : "/api/auth/teacher/login";

      await API.post(url, { email, password });

      alert("Login Successful");
    } catch (error) {
      alert("Login Failed");
    }
  };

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

        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}

export default Login;