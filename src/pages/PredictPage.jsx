// import React, { useState, useCallback } from "react";
// import { ShieldCheck } from "lucide-react";
// // FIX: Using the correct relative path from 'pages' up to 'src'
// import { API_BASE_URL, useClerkAuth } from "../constants.js";

// const PredictPage = () => {
//   const [inputMode, setInputMode] = useState("url");
//   const [inputValue, setInputValue] = useState("");
//   const [prediction, setPrediction] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const { authToken, isAuthenticated } = useClerkAuth();

//   const handlePredict = useCallback(async () => {
//     // We use the simplified 'isAuthenticated' from constants.js
//     if (!isAuthenticated) {
//       setError("Authentication is not ready."); // Simplified error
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
//         // Basic check, not a full URL validation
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
//           // The backend *requires* an auth header, so we send the mock token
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
//           // FIX: Changed type="url" to type="text" to remove the broken image icon
//           <input
//             type="text"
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
//               {/* FIX: Corrected the typo </np> to </p> */}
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

// export default PredictPage;

import React, { useState, useCallback } from "react";
import { ShieldCheck } from "lucide-react";
// FIX: Using the correct relative path from 'pages' up to 'src'
import { API_BASE_URL, useClerkAuth } from "../constants.js";

const PredictPage = () => {
  const [inputMode, setInputMode] = useState("url");
  const [inputValue, setInputValue] = useState("");
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { authToken, isAuthenticated } = useClerkAuth();

  const handlePredict = useCallback(async () => {
    // We use the simplified 'isAuthenticated' from constants.js
    if (!isAuthenticated) {
      setError("Authentication is not ready."); // Simplified error
      return;
    }
    if (!inputValue.trim()) {
      setError("Input cannot be empty.");
      return;
    }

    setLoading(true);
    setError(null);
    setPrediction(null);

    let payload = {};
    if (inputMode === "url") {
      try {
        // Basic check, not a full URL validation
        new URL(inputValue);
      } catch {
        setError("Invalid URL format.");
        setLoading(false);
        return;
      }
      payload = { url: inputValue };
    } else {
      if (inputValue.length < 100) {
        setError("Please enter at least 100 characters for text analysis.");
        setLoading(false);
        return;
      }
      payload = { text: inputValue };
    }

    try {
      const response = await fetch(`${API_BASE_URL}/predict`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // The backend *requires* an auth header, so we send the mock token
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Prediction failed. Check API logs.");
      }

      setPrediction(data);
    } catch (err) {
      console.error("API Error:", err);
      setError(
        err.message ||
          "Error connecting to the Flask API. Is the backend running on port 5000?"
      );
    } finally {
      setLoading(false);
    }
  }, [inputValue, inputMode, isAuthenticated, authToken]);

  const resultColor = prediction
    ? prediction.label === "Real"
      ? "text-green-500 dark:text-green-400"
      : "text-red-500 dark:text-red-400"
    : "text-gray-500";
  const buttonAccent =
    "bg-green-600 dark:bg-green-700 hover:bg-green-700 dark:hover:bg-green-800";

  return (
    <div className="pt-24 p-4 min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-200">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white">
          Verify Article Trust
        </h2>

        {/* Input Mode Selector */}
        <div className="flex space-x-2 sm:space-x-4 mb-6">
          <button
            onClick={() => {
              setInputMode("url");
              setInputValue("");
              setError(null);
            }}
            className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
              inputMode === "url"
                ? `text-white shadow-md ${buttonAccent}`
                : "bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-green-100 dark:hover:bg-gray-800 hover:text-green-600 dark:hover:text-green-300"
            } hover:shadow-lg`}
          >
            Input URL
          </button>
          <button
            onClick={() => {
              setInputMode("text");
              setInputValue("");
              setError(null);
            }}
            className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
              inputMode === "text"
                ? `text-white shadow-md ${buttonAccent}`
                : "bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-green-100 dark:hover:bg-gray-800 hover:text-green-600 dark:hover:text-green-300"
            } hover:shadow-lg`}
          >
            Paste Text
          </button>
        </div>

        {/* Input Field */}
        {inputMode === "url" ? (
          // FIX: Changed type="url" to type="text" to remove the broken image icon
          <input
            type="text"
            placeholder="Paste news article URL here..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg shadow-inner focus:ring-green-500 focus:border-green-500 text-gray-800 dark:text-gray-100 dark:bg-gray-900"
          />
        ) : (
          <textarea
            placeholder="Paste the full article content here (min 100 chars)..."
            rows="8"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg shadow-inner focus:ring-green-500 focus:border-green-500 text-gray-800 dark:text-gray-100 dark:bg-gray-900 resize-y"
          />
        )}

        {/* Action Button */}
        <button
          onClick={handlePredict}
          disabled={loading || !isAuthenticated}
          className={`mt-4 w-full py-3 rounded-lg font-semibold text-white transition-colors flex items-center justify-center space-x-2 ${
            loading || !isAuthenticated
              ? "bg-gray-400 dark:bg-gray-600 cursor-not-allowed"
              : `${buttonAccent} shadow-lg focus:ring-4 focus:ring-green-300 transform hover:scale-[1.01]`
          } hover:shadow-xl`}
        >
          {loading ? (
            <svg
              className="animate-spin h-5 w-5 text-white"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
          ) : (
            <ShieldCheck className="w-5 h-5" />
          )}
          <span>{loading ? "Analyzing..." : "Analyze Trust"}</span>
        </button>

        {/* Error/Result Area */}
        <div className="mt-8 p-6 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800">
          <h3 className="text-xl font-semibold mb-3 text-gray-700 dark:text-white">
            Analysis Result
          </h3>

          {error && (
            <p className="text-red-500 bg-red-100 dark:bg-red-900 dark:text-red-300 p-3 rounded-md border border-red-200 dark:border-red-700">
              {error}
            </p>
          )}

          {prediction && (
            <div className="space-y-2">
              <p className="text-lg">
                <strong className="text-gray-800 dark:text-gray-100">
                  Classification:
                </strong>{" "}
                <span className={`font-extrabold text-2xl ${resultColor}`}>
                  {prediction.label.toUpperCase()}
                </span>
              </p>
              <p className="text-lg text-gray-700 dark:text-gray-300">
                <strong className="text-gray-800 dark:text-gray-100">
                  Confidence:
                </strong>{" "}
                <span className={`font-bold ${resultColor}`}>
                  {(prediction.confidence * 100).toFixed(2)}%
                </span>
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400 pt-2">
                *The prediction is based on the trained SVM model. No guarantee
                of absolute truth.
              </p>
            </div>
          )}
          {!error && !prediction && !loading && (
            <p className="text-gray-500 dark:text-gray-400">
              Enter a URL or text to begin the analysis.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default PredictPage;
