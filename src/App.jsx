// import React, { useState, useEffect, useCallback } from "react";
// import {
//   ShieldCheck,
//   History,
//   Info,
//   Home,
//   ArrowRight,
//   Sun,
//   Moon,
//   Send,
// } from "lucide-react";

// // --- Configuration ---
// // IMPORTANT: Keep the API URL as localhost:5000 since your Flask app is running there.
// const API_BASE_URL = "http://localhost:5000";

// // Mock Data for History Page (since Neon DB integration is backend-only for now)
// const MOCK_HISTORY = [
//   {
//     id: 1,
//     type: "URL",
//     result: "Real",
//     confidence: 0.98,
//     date: "2025-11-14 10:30",
//   },
//   {
//     id: 2,
//     type: "Text",
//     result: "Fake",
//     confidence: 0.85,
//     date: "2025-11-14 11:45",
//   },
//   {
//     id: 3,
//     type: "URL",
//     result: "Real",
//     confidence: 0.99,
//     date: "2025-11-15 09:15",
//   },
// ];

// // Custom style for the glow effect on text elements
// const textGlowStyle = {
//   textShadow:
//     "0 0 5px rgba(16, 185, 129, 0.6), 0 0 10px rgba(16, 185, 129, 0.4)", // Green-600 glow
// };

// // --- AUTHENTICATION MOCK HOOK ---
// const useClerkAuth = () => {
//   const [authToken, setAuthToken] = useState("MOCK_CLERK_JWT_FOR_DEMO");
//   const [isAuthenticated, setIsAuthenticated] = useState(true);

//   return { authToken, isAuthenticated };
// };

// // --- CUSTOM CURSOR GLOW ---
// const CursorGlow = ({ isDarkTheme }) => {
//   const [position, setPosition] = useState({ x: 0, y: 0 });

//   useEffect(() => {
//     // Hide custom cursor on touch devices/small screens
//     if (window.innerWidth < 768) return;

//     const handleMouseMove = (e) => {
//       setPosition({ x: e.clientX, y: e.clientY });
//     };

//     window.addEventListener("mousemove", handleMouseMove);
//     return () => window.removeEventListener("mousemove", handleMouseMove);
//   }, []);

//   // Hide on mobile/tablet (md:block ensures it's visible on desktop only)
//   if (typeof window !== "undefined" && window.innerWidth < 768) return null;

//   return (
//     <div
//       className={`fixed top-0 left-0 w-8 h-8 md:w-16 md:h-16 rounded-full pointer-events-none z-50 transition-transform duration-75 ease-out md:block hidden`}
//       style={{
//         transform: `translate(${position.x - 32}px, ${position.y - 32}px)`,
//         background: isDarkTheme
//           ? "rgba(16, 185, 129, 0.4)"
//           : "rgba(16, 185, 129, 0.2)",
//         filter: "blur(20px)",
//         opacity: isDarkTheme ? 0.6 : 0.4,
//       }}
//     />
//   );
// };

// // --- COMPONENTS ---

// // 1. Navbar Component
// const Navbar = ({ currentPage, setCurrentPage, isDarkTheme, toggleTheme }) => (
//   <nav className="fixed top-0 left-0 right-0 z-10 bg-white/95 dark:bg-gray-950/90 shadow-lg dark:shadow-2xl backdrop-blur-sm">
//     <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//       <div className="flex justify-between items-center h-16">
//         {/* Logo (Factify) - Clicks go to Home */}
//         <div
//           className="flex-shrink-0 cursor-pointer"
//           onClick={() => setCurrentPage("home")}
//         >
//           <div className="flex items-center space-x-2">
//             <ShieldCheck
//               className="w-6 h-6 text-green-600 dark:text-green-500"
//               style={isDarkTheme ? textGlowStyle : {}}
//             />
//             <span
//               className="text-xl font-extrabold text-gray-900 dark:text-white tracking-tight md:text-2xl"
//               style={isDarkTheme ? textGlowStyle : {}}
//             >
//               Factify
//             </span>
//           </div>
//         </div>

//         {/* Navigation Links and Theme Switcher */}
//         <div className="flex items-center space-x-2 sm:space-x-4">
//           {[
//             { name: "Home", page: "home", icon: Home },
//             { name: "Predict", page: "predict", icon: ShieldCheck },
//             { name: "History", page: "history", icon: History },
//             { name: "About", page: "about", icon: Info },
//           ].map((item) => (
//             <a
//               key={item.name}
//               href="#"
//               onClick={(e) => {
//                 e.preventDefault();
//                 setCurrentPage(item.page);
//               }}
//               className={`flex items-center px-2 sm:px-3 py-2 text-sm font-medium rounded-md transition duration-150 ease-in-out ${
//                 currentPage === item.page
//                   ? "bg-green-600 text-white shadow-md dark:bg-green-700"
//                   : "text-gray-600 dark:text-gray-300 hover:bg-green-100 dark:hover:bg-gray-800 hover:text-green-600 dark:hover:text-green-300"
//               } hover:shadow-lg`}
//             >
//               <item.icon className="w-4 h-4 mr-0 sm:mr-1" />
//               <span className="hidden sm:inline">{item.name}</span>
//             </a>
//           ))}

//           {/* Theme Switcher */}
//           <button
//             onClick={toggleTheme}
//             className="p-2 ml-1 sm:ml-4 rounded-full text-gray-600 dark:text-yellow-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors hover:scale-110"
//             aria-label="Toggle Dark Mode"
//           >
//             {isDarkTheme ? (
//               <Sun className="w-5 h-5" />
//             ) : (
//               <Moon className="w-5 h-5" />
//             )}
//           </button>
//         </div>
//       </div>
//     </div>
//   </nav>
// );

// // 2. HomePage (Hero Section)
// const HomePage = ({ setCurrentPage, isDarkTheme }) => (
//   <div className="pt-24 pb-16 bg-gray-50 dark:bg-gray-950 min-h-screen flex items-center justify-center px-4">
//     <div className="max-w-4xl mx-auto text-center">
//       {/* Hero Title with Glow */}
//       <h1
//         className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white leading-tight mb-4"
//         style={isDarkTheme ? textGlowStyle : {}}
//       >
//         The Factify Trust Scanner
//       </h1>
//       <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
//         Verify the veracity of online news with our advanced Machine Learning
//         model, powered by an SVM classifier.
//       </p>

//       {/* Project Introduction */}
//       <div className="bg-white dark:bg-gray-900 p-6 sm:p-10 rounded-xl shadow-2xl border border-gray-100 dark:border-gray-800 text-left">
//         <h2 className="text-2xl sm:text-3xl font-bold text-green-700 dark:text-green-500 mb-4 flex items-center">
//           <ShieldCheck className="w-6 h-6 sm:w-7 sm:h-7 mr-3" />
//           Our Project's Mission and Need
//         </h2>
//         <p className="text-base text-gray-700 dark:text-gray-300 mb-6">
//           In an era of rapid digital information flow, distinguishing between
//           real and fake news is critical. This minor project addresses that need
//           by providing a secure, high-accuracy tool to assess article content.
//         </p>

//         <ul className="space-y-4 text-gray-700 dark:text-gray-300">
//           <li className="flex items-start">
//             <ArrowRight className="w-5 h-5 mt-1 mr-3 text-green-500 flex-shrink-0" />
//             <div>
//               <strong className="font-semibold">
//                 High-Accuracy SVM Model:
//               </strong>{" "}
//               We utilize a finely tuned Support Vector Machine (SVM)
//               classifier—trained on a large news dataset—achieving over 99%
//               accuracy in distinguishing between real and fabricated news
//               stories.
//             </div>
//           </li>
//           <li className="flex items-start">
//             <ArrowRight className="w-5 h-5 mt-1 mr-3 text-green-500 flex-shrink-0" />
//             <div>
//               <strong className="font-semibold">
//                 Robust Backend Architecture:
//               </strong>{" "}
//               The system is built on a clean Python Flask REST API, ensuring
//               fast, scalable predictions and secure user data logging using a
//               PostgreSQL (Neon DB) instance.
//             </div>
//           </li>
//           <li className="flex items-start">
//             <ArrowRight className="w-5 h-5 mt-1 mr-3 text-green-500 flex-shrink-0" />
//             <div>
//               <strong className="font-semibold">
//                 Secure & Modern Frontend:
//               </strong>{" "}
//               The React web application offers a clean user interface,
//               supporting both URL scraping and raw text input, with a foundation
//               for Clerk-based user authentication.
//             </div>
//           </li>
//         </ul>
//       </div>

//       {/* Call to Action */}
//       <div className="mt-10">
//         <button
//           onClick={() => setCurrentPage("predict")}
//           className="px-8 py-3 bg-green-600 dark:bg-green-700 text-white font-semibold text-lg rounded-full shadow-lg hover:bg-green-700 dark:hover:bg-green-800 transition duration-300 transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-green-300 hover:shadow-xl"
//         >
//           Start Verifying News Now
//         </button>
//       </div>
//     </div>
//   </div>
// );

// // 3. Predict Page
// const PredictPage = () => {
//   const [inputMode, setInputMode] = useState("url");
//   const [inputValue, setInputValue] = useState("");
//   const [prediction, setPrediction] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const { authToken, isAuthenticated } = useClerkAuth();

//   const handlePredict = useCallback(async () => {
//     if (!isAuthenticated) {
//       setError("Please sign in to make a prediction.");
//       return;
//     }
//     if (!inputValue.trim()) {
//       setError("Input cannot be empty.");
//       return;
//     }

//     setLoading(true);
//     setError(null);
//     setPrediction(null);

//     let payload = {};
//     if (inputMode === "url") {
//       try {
//         new URL(inputValue);
//       } catch {
//         setError("Invalid URL format.");
//         setLoading(false);
//         return;
//       }
//       payload = { url: inputValue };
//     } else {
//       if (inputValue.length < 100) {
//         setError("Please enter at least 100 characters for text analysis.");
//         setLoading(false);
//         return;
//       }
//       payload = { text: inputValue };
//     }

//     try {
//       const response = await fetch(`${API_BASE_URL}/predict`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${authToken}`,
//         },
//         body: JSON.stringify(payload),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.error || "Prediction failed. Check API logs.");
//       }

//       setPrediction(data);
//     } catch (err) {
//       console.error("API Error:", err);
//       setError(
//         err.message ||
//           "Error connecting to the Flask API. Is the backend running on port 5000?"
//       );
//     } finally {
//       setLoading(false);
//     }
//   }, [inputValue, inputMode, isAuthenticated, authToken]);

//   const resultColor = prediction
//     ? prediction.label === "Real"
//       ? "text-green-500 dark:text-green-400"
//       : "text-red-500 dark:text-red-400"
//     : "text-gray-500";
//   const buttonAccent =
//     "bg-green-600 dark:bg-green-700 hover:bg-green-700 dark:hover:bg-green-800";

//   return (
//     <div className="pt-24 p-4 min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-200">
//       <div className="max-w-3xl mx-auto">
//         <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">
//           Verify Article Trust
//         </h2>

//         {/* Input Mode Selector */}
//         <div className="flex space-x-2 sm:space-x-4 mb-6">
//           <button
//             onClick={() => {
//               setInputMode("url");
//               setInputValue("");
//               setError(null);
//             }}
//             className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
//               inputMode === "url"
//                 ? `text-white shadow-md ${buttonAccent}`
//                 : "bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-green-100 dark:hover:bg-gray-800 hover:text-green-600 dark:hover:text-green-300"
//             } hover:shadow-lg`}
//           >
//             Input URL
//           </button>
//           <button
//             onClick={() => {
//               setInputMode("text");
//               setInputValue("");
//               setError(null);
//             }}
//             className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
//               inputMode === "text"
//                 ? `text-white shadow-md ${buttonAccent}`
//                 : "bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-green-100 dark:hover:bg-gray-800 hover:text-green-600 dark:hover:text-green-300"
//             } hover:shadow-lg`}
//           >
//             Paste Text
//           </button>
//         </div>

//         {/* Input Field */}
//         {inputMode === "url" ? (
//           <input
//             type="url"
//             placeholder="Paste news article URL here..."
//             value={inputValue}
//             onChange={(e) => setInputValue(e.target.value)}
//             className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg shadow-inner focus:ring-green-500 focus:border-green-500 text-gray-800 dark:text-gray-100 dark:bg-gray-900"
//           />
//         ) : (
//           <textarea
//             placeholder="Paste the full article content here (min 100 chars)..."
//             rows="8"
//             value={inputValue}
//             onChange={(e) => setInputValue(e.target.value)}
//             className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg shadow-inner focus:ring-green-500 focus:border-green-500 text-gray-800 dark:text-gray-100 dark:bg-gray-900 resize-y"
//           />
//         )}

//         {/* Action Button */}
//         <button
//           onClick={handlePredict}
//           disabled={loading || !isAuthenticated}
//           className={`mt-4 w-full py-3 rounded-lg font-semibold text-white transition-colors flex items-center justify-center space-x-2 ${
//             loading || !isAuthenticated
//               ? "bg-gray-400 dark:bg-gray-600 cursor-not-allowed"
//               : `${buttonAccent} shadow-lg focus:ring-4 focus:ring-green-300 transform hover:scale-[1.01]`
//           } hover:shadow-xl`}
//         >
//           {loading ? (
//             <svg
//               className="animate-spin h-5 w-5 text-white"
//               viewBox="0 0 24 24"
//             >
//               <circle
//                 className="opacity-25"
//                 cx="12"
//                 cy="12"
//                 r="10"
//                 stroke="currentColor"
//                 strokeWidth="4"
//               ></circle>
//               <path
//                 className="opacity-75"
//                 fill="currentColor"
//                 d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
//               ></path>
//             </svg>
//           ) : (
//             <ShieldCheck className="w-5 h-5" />
//           )}
//           <span>{loading ? "Analyzing..." : "Analyze Trust"}</span>
//         </button>

//         {/* Error/Result Area */}
//         <div className="mt-8 p-6 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800">
//           <h3 className="text-xl font-semibold mb-3 text-gray-700 dark:text-white">
//             Analysis Result
//           </h3>

//           {error && (
//             <p className="text-red-500 bg-red-100 dark:bg-red-900 dark:text-red-300 p-3 rounded-md border border-red-200 dark:border-red-700">
//               {error}
//             </p>
//           )}

//           {prediction && (
//             <div className="space-y-2">
//               <p className="text-lg">
//                 <strong className="text-gray-800 dark:text-gray-100">
//                   Classification:
//                 </strong>{" "}
//                 <span className={`font-extrabold text-2xl ${resultColor}`}>
//                   {prediction.label.toUpperCase()}
//                 </span>
//               </p>
//               <p className="text-lg text-gray-700 dark:text-gray-300">
//                 <strong className="text-gray-800 dark:text-gray-100">
//                   Confidence:
//                 </strong>{" "}
//                 <span className={`font-bold ${resultColor}`}>
//                   {(prediction.confidence * 100).toFixed(2)}%
//                 </span>
//               </p>
//               <p className="text-sm text-gray-500 dark:text-gray-400 pt-2">
//                 *The prediction is based on the trained SVM model. No guarantee
//                 of absolute truth.
//               </p>
//             </div>
//           )}
//           {!error && !prediction && !loading && (
//             <p className="text-gray-500 dark:text-gray-400">
//               Enter a URL or text to begin the analysis.
//             </p>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// // 4. History Page (Mock)
// const HistoryPage = () => (
//   <div className="pt-24 p-4 min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-200">
//     <div className="max-w-4xl mx-auto">
//       <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white flex items-center">
//         <History className="w-6 h-6 mr-2" /> Past Analysis History
//       </h2>
//       <p className="text-gray-600 dark:text-gray-300 mb-8">
//         This section represents the history logged to your secure PostgreSQL
//         (Neon DB) instance.
//       </p>

//       <div className="bg-white dark:bg-gray-900 shadow-xl rounded-xl overflow-x-auto border border-gray-100 dark:border-gray-800">
//         <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800">
//           <thead className="bg-gray-50 dark:bg-gray-800">
//             <tr>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
//                 Date/Time
//               </th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
//                 Input Type
//               </th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
//                 Result
//               </th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
//                 Confidence
//               </th>
//             </tr>
//           </thead>
//           <tbody className="bg-white dark:bg-gray-950 divide-y divide-gray-200 dark:divide-gray-800">
//             {MOCK_HISTORY.map((item) => (
//               <tr
//                 key={item.id}
//                 className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
//               >
//                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
//                   {item.date}
//                 </td>
//                 <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-200">
//                   {item.type}
//                 </td>
//                 <td
//                   className={`px-6 py-4 whitespace-nowrap text-sm font-bold ${
//                     item.result === "Real"
//                       ? "text-green-600 dark:text-green-400"
//                       : "text-red-600 dark:text-red-400"
//                   }`}
//                 >
//                   {item.result}
//                 </td>
//                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-200">
//                   {(item.confidence * 100).toFixed(2)}%
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   </div>
// );

// // New Feedback Form Component
// const FeedbackForm = () => {
//   const [status, setStatus] = useState(null);
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const form = e.target;
//     const data = new FormData(form);

//     const FORMSPREE_URL = "YOUR_FORMSPREE_ENDPOINT_HERE";

//     if (FORMSPREE_URL === "YOUR_FORMSPREE_ENDPOINT_HERE") {
//       setStatus("error");
//       return;
//     }

//     try {
//       const response = await fetch(FORMSPREE_URL, {
//         method: "POST",
//         body: data,
//         headers: {
//           Accept: "application/json",
//         },
//       });

//       if (response.ok) {
//         setStatus("success");
//         form.reset();
//       } else {
//         setStatus("error");
//       }
//     } catch (error) {
//       setStatus("error");
//     }
//   };

//   return (
//     <div className="mt-10 p-6 bg-white dark:bg-gray-900 rounded-xl shadow-md border border-gray-200 dark:border-gray-800">
//       <h3 className="text-2xl font-semibold mb-4 text-green-700 dark:text-green-500">
//         Provide Feedback
//       </h3>
//       <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
//         Help us improve Factify! Submissions are sent securely via Formspree.
//         Remember to replace the placeholder Formspree endpoint in the code to
//         make this work.
//       </p>

//       <form onSubmit={handleSubmit} className="space-y-4">
//         <div>
//           <label
//             htmlFor="email"
//             className="block text-sm font-medium text-gray-700 dark:text-gray-300"
//           >
//             Email Address
//           </label>
//           <input
//             type="email"
//             name="email"
//             id="email"
//             required
//             className="mt-1 block w-full p-2 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 dark:bg-gray-800 dark:text-white"
//           />
//         </div>
//         <div>
//           <label
//             htmlFor="message"
//             className="block text-sm font-medium text-gray-700 dark:text-gray-300"
//           >
//             Your Feedback
//           </label>
//           <textarea
//             id="message"
//             name="message"
//             rows="4"
//             required
//             className="mt-1 block w-full p-2 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 dark:bg-gray-800 dark:text-white resize-y"
//           ></textarea>
//         </div>

//         <button
//           type="submit"
//           className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-800 transition duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transform hover:scale-[1.01]"
//         >
//           Send Feedback
//         </button>
//       </form>

//       {status === "success" && (
//         <p className="mt-4 p-3 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 rounded-md">
//           Thank you for your feedback!
//         </p>
//       )}
//       {status === "error" && (
//         <p className="mt-4 p-3 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 rounded-md">
//           Error submitting form. Please check the Formspree URL in the code.
//         </p>
//       )}
//     </div>
//   );
// };

// // 5. About Page
// const AboutPage = () => (
//   <div className="pt-24 p-4 min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-200">
//     <div className="max-w-4xl mx-auto space-y-8">
//       <h2 className="text-3xl font-bold text-gray-800 dark:text-white flex items-center">
//         <Info className="w-6 h-6 mr-2" /> About Factify and the Technology Stack
//       </h2>

//       {/* Backend Section */}
//       <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-xl shadow-md border border-gray-200 dark:border-gray-800">
//         <h3 className="text-2xl font-semibold mb-3 text-green-700 dark:text-green-500">
//           Backend: Flask, SVM, & Data
//         </h3>
//         <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2">
//           <li>
//             <strong>Framework:</strong> Python Flask REST API for lightweight
//             and fast serving of the model.
//           </li>
//           <li>
//             <strong>Model:</strong> Support Vector Machine (SVM) Classifier,
//             trained using TF-IDF text features, achieving high performance.
//           </li>
//           <li>
//             <strong>Data Extraction:</strong> Utilizes `newspaper3k` and
//             `BeautifulSoup` for robust URL content scraping.
//           </li>
//           <li>
//             <strong>Database:</strong> PostgreSQL (Neon DB) is used for secure
//             logging of all prediction queries and results.
//           </li>
//         </ul>
//       </div>

//       {/* Frontend Section */}
//       <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-xl shadow-md border border-gray-200 dark:border-gray-800">
//         <h3 className="text-2xl font-semibold mb-3 text-green-700 dark:text-green-500">
//           Frontend: React and UI/UX
//         </h3>
//         <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2">
//           <li>
//             <strong>Framework:</strong> React (Single-File Component) for a
//             dynamic and modern user experience.
//           </li>
//           <li>
//             <strong>Styling:</strong> Tailwind CSS for responsive design,
//             ensuring a clean and accessible interface on all devices.
//           </li>
//           <li>
//             <strong>Authentication:</strong> Integration placeholder for Clerk
//             to handle secure user authentication and authorization required by
//             the API.
//           </li>
//         </ul>
//       </div>

//       {/* Authorship */}
//       <p className="text-lg text-gray-600 dark:text-gray-400 pt-4">
//         This project was developed as a minor project submission, combining
//         machine learning, backend API development, and modern web frontend
//         design.
//       </p>

//       {/* Feedback Form */}
//       <FeedbackForm />
//     </div>
//   </div>
// );

// // --- MAIN APP COMPONENT ---
// export default function App() {
//   const [currentPage, setCurrentPage] = useState("home");
//   const [isDarkTheme, setIsDarkTheme] = useState(true);

//   // Effect to apply/remove the 'dark' class to the HTML root element
//   useEffect(() => {
//     if (isDarkTheme) {
//       document.documentElement.classList.add("dark");
//     } else {
//       document.documentElement.classList.remove("dark");
//     }
//   }, [isDarkTheme]);

//   const toggleTheme = () => setIsDarkTheme((prev) => !prev);

//   const renderPage = () => {
//     switch (currentPage) {
//       case "predict":
//         return <PredictPage />;
//       case "history":
//         return <HistoryPage />;
//       case "about":
//         return <AboutPage />;
//       case "home":
//       default:
//         return (
//           <HomePage setCurrentPage={setCurrentPage} isDarkTheme={isDarkTheme} />
//         );
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
//       {/* Custom Cursor Glow (Desktop Only) */}
//       <CursorGlow isDarkTheme={isDarkTheme} />

//       <Navbar
//         currentPage={currentPage}
//         setCurrentPage={setCurrentPage}
//         isDarkTheme={isDarkTheme}
//         toggleTheme={toggleTheme}
//       />
//       <main className="pb-16">{renderPage()}</main>

//       {/* Footer */}
//       <footer className="w-full bg-gray-800 dark:bg-gray-900 text-white py-4 fixed bottom-0">
//         <div className="max-w-7xl mx-auto px-4 text-center text-sm">
//           &copy; {new Date().getFullYear()} Factify Trust Scanner | Minor
//           Project. All rights reserved.
//         </div>
//       </footer>
//     </div>
//   );
// }


// import React, { useState, useEffect } from "react";
// import Navbar from "./components/Navbar";
// import CursorGlow from "./components/CursorGlow";
// import HomePage from "./pages/HomePage";
// import PredictPage from "./pages/PredictPage";
// import HistoryPage from "./pages/HistoryPage";
// import AboutPage from "./pages/AboutPage";

// // --- GLOBAL CONFIGURATION & CONTEXT ---
// export const API_BASE_URL = "http://localhost:5000";

// // Custom style for the green glow effect on text elements
// export const textGlowStyle = {
//   textShadow:
//     "0 0 5px rgba(16, 185, 129, 0.6), 0 0 10px rgba(16, 185, 129, 0.4)", // Green-600 glow
// };

// // AUTHENTICATION MOCK HOOK (Simulates Clerk)
// export const useClerkAuth = () => {
//   const [authToken] = useState("MOCK_CLERK_JWT_FOR_DEMO");
//   const [isAuthenticated] = useState(true);
//   return { authToken, isAuthenticated };
// };
// // ------------------------------------

// export default function App() {
//   const [currentPage, setCurrentPage] = useState("home");
//   // Initialize state based on user's preference for dark theme
//   const [isDarkTheme, setIsDarkTheme] = useState(true);

//   // Effect to apply/remove the 'dark' class to the HTML root element
//   useEffect(() => {
//     if (isDarkTheme) {
//       document.documentElement.classList.add("dark");
//     } else {
//       document.documentElement.classList.remove("dark");
//     }
//   }, [isDarkTheme]);

//   const toggleTheme = () => setIsDarkTheme((prev) => !prev);

//   const renderPage = () => {
//     switch (currentPage) {
//       case "predict":
//         return <PredictPage />;
//       case "history":
//         return <HistoryPage />;
//       case "about":
//         return <AboutPage />;
//       case "home":
//       default:
//         return (
//           <HomePage setCurrentPage={setCurrentPage} isDarkTheme={isDarkTheme} />
//         );
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
//       {/* Custom Cursor Glow (Desktop Only) */}
//       <CursorGlow isDarkTheme={isDarkTheme} />

//       <Navbar
//         currentPage={currentPage}
//         setCurrentPage={setCurrentPage}
//         isDarkTheme={isDarkTheme}
//         toggleTheme={toggleTheme}
//       />
//       <main className="pb-16">{renderPage()}</main>

//       {/* Footer */}
//       <footer className="w-full bg-gray-800 dark:bg-gray-900 text-white py-4 fixed bottom-0">
//         <div className="max-w-7xl mx-auto px-4 text-center text-sm">
//           &copy; {new Date().getFullYear()} Factify Trust Scanner | Minor
//           Project. All rights reserved.
//         </div>
//       </footer>
//     </div>
//   );
// }


// import React, { useState, useEffect } from "react";
// // FIX: Using the '@/' alias defined in vite.config.js for robust path resolution
// import Navbar from "@/components/Navbar.jsx";
// import CursorGlow from "@/components/CursorGlow.jsx";
// import HomePage from "@/pages/HomePage.jsx";
// import PredictPage from "@/pages/PredictPage.jsx";
// import HistoryPage from "@/pages/HistoryPage.jsx";
// import AboutPage from "@/pages/AboutPage.jsx";

// // --- MAIN APP COMPONENT ---
// export default function App() {
//   const [currentPage, setCurrentPage] = useState("home");
//   // Initialize state based on user's preference for dark theme
//   const [isDarkTheme, setIsDarkTheme] = useState(true);

//   // Effect to apply/remove the 'dark' class to the HTML root element
//   useEffect(() => {
//     if (isDarkTheme) {
//       document.documentElement.classList.add("dark");
//     } else {
//       document.documentElement.classList.remove("dark");
//     }
//   }, [isDarkTheme]);

//   const toggleTheme = () => setIsDarkTheme((prev) => !prev);

//   const renderPage = () => {
//     switch (currentPage) {
//       case "predict":
//         return <PredictPage />;
//       case "history":
//         return <HistoryPage />;
//       case "about":
//         return <AboutPage />;
//       case "home":
//       default:
//         // Pass the necessary props down to the HomePage
//         return (
//           <HomePage setCurrentPage={setCurrentPage} isDarkTheme={isDarkTheme} />
//         );
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
//       {/* Custom Cursor Glow (Desktop Only) */}
//       <CursorGlow isDarkTheme={isDarkTheme} />

//       <Navbar
//         currentPage={currentPage}
//         setCurrentPage={setCurrentPage}
//         isDarkTheme={isDarkTheme}
//         toggleTheme={toggleTheme}
//       />
//       {/* Main content area that switches pages */}
//       <main className="pb-16">{renderPage()}</main>

//       {/* Footer */}
//       <footer className="w-full bg-gray-800 dark:bg-gray-900 text-white py-4 fixed bottom-0">
//         <div className="max-w-7xl mx-auto px-4 text-center text-sm">
//           &copy; {new Date().getFullYear()} Factify Trust Scanner | Minor
//           Project. All rights reserved.
//         </div>
//       </footer>
//     </div>
//   );
// }


import React, { useState, useEffect } from "react";

// FIX: Using relative paths from App.jsx (which is in /src)
// to the files in /src/components/ and /src/pages/
import Navbar from "./components/Navbar.jsx";
import CursorGlow from "./components/CursorGlow.jsx";
import HomePage from "./pages/HomePage.jsx";
import PredictPage from "./pages/PredictPage.jsx";
import HistoryPage from "./pages/HistoryPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  // Default to dark theme
  const [isDarkTheme, setIsDarkTheme] = useState(true);

  // Effect to apply/remove the 'dark' class to the HTML root element
  useEffect(() => {
    if (isDarkTheme) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkTheme]);

  const toggleTheme = () => setIsDarkTheme((prev) => !prev);

  // This function acts as the "router"
  const renderPage = () => {
    switch (currentPage) {
      case "predict":
        return <PredictPage />;
      case "history":
        // Pass props needed by the HistoryPage (for fetching and chart colors)
        return (
          <HistoryPage currentPage={currentPage} isDarkTheme={isDarkTheme} />
        );
      case "about":
        return <AboutPage />;
      case "home":
      default:
        // Pass props needed by the HomePage
        return (
          <HomePage setCurrentPage={setCurrentPage} isDarkTheme={isDarkTheme} />
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      {/* Custom Cursor Glow (Desktop Only) */}
      <CursorGlow isDarkTheme={isDarkTheme} />

      {/* Navbar is rendered on every page */}
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        isDarkTheme={isDarkTheme}
        toggleTheme={toggleTheme}
      />

      {/* Main content area where the current page is rendered */}
      <main className="pb-16">{renderPage()}</main>

      {/* Footer is rendered on every page */}
      <footer className="w-full bg-gray-800 dark:bg-gray-900 text-white py-4 fixed bottom-0">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm">
          &copy; {new Date().getFullYear()} Factify Trust Scanner | Minor
          Project. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

