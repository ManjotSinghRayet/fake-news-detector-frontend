import { useState } from "react";

// --- GLOBAL CONFIGURATION & STYLING CONSTANTS ---
export const API_BASE_URL = "http://127.0.0.1:5000";

// Custom style for the green glow effect on text elements
export const textGlowStyle = {
  textShadow:
    "0 0 5px rgba(16, 185, 129, 0.6), 0 0 10px rgba(16, 185, 129, 0.4)", // Green-600 glow
};

// AUTHENTICATION MOCK HOOK (SIMPLIFIED FOR TESTING)
// This simplifies user authentication for now, allowing API calls.
export const useClerkAuth = () => {
  const [isAuthenticated] = useState(true);
  // We return a mock token because the backend *requires* an auth header
  return { isAuthenticated, authToken: "MOCK_TOKEN" };
};

// import { useState } from "react";

// // --- GLOBAL CONFIGURATION & STYLING CONSTANTS ---
// export const API_BASE_URL = "http://127.0.0.1:5000/";

// // Custom style for the green glow effect on text elements
// export const textGlowStyle = {
//   textShadow:
//     "0 0 5px rgba(16, 185, 129, 0.6), 0 0 10px rgba(16, 185, 129, 0.4)", // Green-600 glow
// };

// AUTHENTICATION MOCK HOOK (SIMPLIFIED FOR TESTING)
// This simplifies user authentication for now, allowing API calls.
// export const useClerkAuth = () => {
//   const [isAuthenticated] = useState(true);
//   // We return a mock token because the backend *requires* an auth header
//   return { isAuthenticated, authToken: "MOCK_TOKEN" };
// };
