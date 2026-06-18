import axios from "axios";

const API = axios.create({
  baseURL: "https://studentpollingsystem.onrender.com",
});

export default API;