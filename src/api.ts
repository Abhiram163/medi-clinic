import axios from "axios";

const api = axios.create({
  baseURL: 'http://localhost:8000/api',  // This stays the same (backend port)
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});