
import api from "./api";

export const registerUser = async (userData) => {
  const response = await api.post("/auth/register", {
    name: userData.name,
    email: userData.email.trim().toLowerCase(),
    studentId: userData.studentId,
    department: userData.department,
    academicYear: userData.academicYear,
    section: userData.section,
    password: userData.password,
  });

  return response.data;
};

export const loginUser = async (credentials) => {
  const response = await api.post("/auth/login", {
    email: credentials.email.trim().toLowerCase(),
    password: credentials.password,
  });

  const userData = response.data;

  if (userData.token) {
    localStorage.setItem("campusconnect_token", userData.token);
  }

  return userData;
};

export const updateUserProfile = async () => {
  throw new Error(
    "Profile editing is not connected to the backend yet."
  );
};
