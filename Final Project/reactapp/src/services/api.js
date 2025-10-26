// src/api.js
import axios from "axios";

// API configuration for different environments
const getApiBaseUrl = () => {
  if (process.env.REACT_APP_API_URL) {
    return process.env.REACT_APP_API_URL;
  }
  
  // Default deployed URL
  return "https://8080-abfbedccdcedefeaacebfaecbcadfeccd.premiumproject.examly.io/api/clubs";
};

const API_BASE_URL = getApiBaseUrl();

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log(`Making ${config.method?.toUpperCase()} request to: ${config.url}`);
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// ---------- CRUD OPERATIONS ----------

//  Add a new club
export const addClub = async (clubData) => {
  const response = await api.post("/addClub", clubData);
  return response.data;
};

// Get all clubs
export const getAllClubs = async () => {
  const response = await api.get("/allClubs");
  return response.data;
};

//  Get clubs by category
export const getClubsByCategory = async (category) => {
  const response = await api.get(`/byCategory?category=${category}`);
  return response.data;
};

// Get clubs sorted by member count (descending)
export const getClubsSortedByMemberCount = async () => {
  const response = await api.get("/sortedByMemberCount");
  return response.data;
};

// Get a single club by ID
export const getClubById = async (id) => {
  const response = await api.get(`/${id}`);
  return response.data;
};

//  Update a club by ID
export const updateClub = async (id, updatedData) => {
  const response = await api.put(`/${id}`, updatedData);
  return response.data;
};

// Delete a club by ID
export const deleteClub = async (id) => {
  await api.delete(`/${id}`);
};

// ---------- EXPORT ALL ----------
export default {
  addClub,
  getAllClubs,
  getClubsByCategory,
  getClubsSortedByMemberCount,
  getClubById,
  updateClub,
  deleteClub,
};
