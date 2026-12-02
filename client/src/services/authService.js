import axios from "axios";

const API_URL = "http://localhost:5000/api/auth";

// ==========================================
// REGISTER USER
// ==========================================
export const registerUser = async (userData) => {
  try {
    console.log("Sending registration data:", userData);

    const response = await axios.post(
      `${API_URL}/register`,
      userData
    );

    console.log("Registration response:", response.data);

    return response.data;
  } catch (error) {
    console.error(
      "Registration API Error:",
      error.response?.data || error.message
    );

    throw error;
  }
};

// ==========================================
// LOGIN USER
// ==========================================
export const loginUser = async (loginData) => {
  try {
    const response = await axios.post(
      `${API_URL}/login`,
      loginData
    );

    return response.data;
  } catch (error) {
    console.error(
      "Login API Error:",
      error.response?.data || error.message
    );

    throw error;
  }
};