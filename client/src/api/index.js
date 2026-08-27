import axios from "axios";

// Ensure baseURL ends with /api
const getBaseUrl = () => {
  let url = process.env.REACT_APP_API_URL || "http://localhost:8080/api";
  if (!url.endsWith("/api") && !url.endsWith("/api/")) {
    url = url.endsWith("/") ? `${url}api` : `${url}/api`;
  }
  return url.endsWith("/") ? url : `${url}/`;
};

const API = axios.create({
  baseURL: getBaseUrl(),
});

export const UserSignUp = async (data) => API.post("user/signup", data);
export const UserSignIn = async (data) => API.post("user/signin", data);

export const getDashboardDetails = async (token) =>
  API.get("user/dashboard", {
    headers: { Authorization: `Bearer ${token}` },
  });

export const getWorkouts = async (token, date) => {
  const queryString = date
    ? date.startsWith("?")
      ? date
      : `?date=${encodeURIComponent(date)}`
    : "";
  return await API.get(`user/workout${queryString}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
};

export const addWorkout = async (token, data) =>
  await API.post(`user/workout`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });

export const getAISuggestions = async (token, data) =>
  await API.post(`ai/suggest`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });


