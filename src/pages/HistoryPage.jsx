// import React, { useState, useEffect } from "react";
// import { History } from "lucide-react";
// // FIX: Using the '@/' alias for robust path resolution
// import { API_BASE_URL, useClerkAuth } from "@/constants.js";
// // Import recharts components
// import {
//   PieChart,
//   Pie,
//   Cell,
//   Tooltip,
//   Legend,
//   ResponsiveContainer,
// } from "recharts";

// const HistoryPage = ({ currentPage, isDarkTheme }) => {
//   // State for storing history, loading status, and errors
//   const [history, setHistory] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState(null);

//   // Get auth token for the API request
//   const { authToken } = useClerkAuth();

//   // This effect will run when the component loads *and* when currentPage changes
//   useEffect(() => {
//     // Only fetch history if this page is the one being viewed
//     if (currentPage === "history") {
//       fetchHistory();
//     }
//   }, [currentPage]); // Dependency array ensures this runs when page becomes active

//   const fetchHistory = async () => {
//     setIsLoading(true);
//     setError(null);
//     try {
//       const response = await fetch(`${API_BASE_URL}/history`, {
//         headers: {
//           // We send the mock token to satisfy the backend placeholder
//           Authorization: `Bearer ${authToken}`,
//         },
//       });

//       if (!response.ok) {
//         const errData = await response.json();
//         throw new Error(
//           errData.error || "Failed to fetch history from the server."
//         );
//       }

//       const data = await response.json();
//       setHistory(data);
//     } catch (err) {
//       setError(err.message || "An unknown error occurred.");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // --- Pie Chart Data Preparation ---
//   // This will re-calculate every time history changes
//   const chartData = [
//     {
//       name: "Real",
//       value: history.filter((item) => item.label === "Real").length,
//     },
//     {
//       name: "Fake",
//       value: history.filter((item) => item.label === "Fake").length,
//     },
//   ];
//   const COLORS = ["#10B981", "#EF4444"]; // Green-500, Red-500
//   // ----------------------------------

//   // Helper component to show the correct content
//   const renderContent = () => {
//     if (isLoading) {
//       return (
//         <div className="text-center text-gray-500 dark:text-gray-400 py-10">
//           <p>Loading history...</p>
//         </div>
//       );
//     }

//     if (error) {
//       return (
//         <div className="text-center text-red-500 dark:text-red-400 py-10">
//           <p>Error: {error}</p>
//         </div>
//       );
//     }

//     if (history.length === 0) {
//       return (
//         <div className="text-center text-gray-500 dark:text-gray-400 py-10">
//           <p>
//             No prediction history found. Your backend may be seeding the
//             database.
//           </p>
//         </div>
//       );
//     }

//     // If we have data, render the table
//     return (
//       <>
//         {/* History Table */}
//         <div className="bg-white dark:bg-gray-900 shadow-xl rounded-xl overflow-x-auto border border-gray-100 dark:border-gray-800">
//           <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800">
//             <thead className="bg-gray-50 dark:bg-gray-800">
//               <tr>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
//                   Date/Time
//                 </th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
//                   Input
//                 </th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
//                   Result
//                 </th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
//                   Confidence
//                 </th>
//               </tr>
//             </thead>
//             <tbody className="bg-white dark:bg-gray-950 divide-y divide-gray-200 dark:divide-gray-800">
//               {history.map((item) => (
//                 <tr
//                   key={item.id}
//                   className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
//                 >
//                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
//                     {item.date}
//                   </td>
//                   <td
//                     className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-200 truncate max-w-xs"
//                     title={item.url}
//                   >
//                     {/* This now correctly shows the truncated text or the URL */}
//                     {item.url}
//                   </td>
//                   <td
//                     className={`px-6 py-4 whitespace-nowrap text-sm font-bold ${
//                       item.label === "Real"
//                         ? "text-green-600 dark:text-green-400"
//                         : "text-red-600 dark:text-red-400"
//                     }`}
//                   >
//                     {item.label}
//                   </td>
//                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-200">
//                     {(item.confidence * 100).toFixed(2)}%
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         {/* --- Pie Chart Section --- */}
//         <div className="mt-12 p-6 bg-white dark:bg-gray-900 rounded-xl shadow-2xl border border-gray-100 dark:border-gray-800">
//           <h3 className="text-2xl font-semibold mb-4 text-green-700 dark:text-green-500">
//             History Breakdown
//           </h3>
//           <div style={{ width: "100%", height: 300 }}>
//             <ResponsiveContainer>
//               <PieChart>
//                 <Pie
//                   data={chartData}
//                   cx="50%"
//                   cy="50%"
//                   labelLine={false}
//                   outerRadius={100}
//                   fill="#8884d8"
//                   dataKey="value"
//                   label={({ name, percent }) =>
//                     `${name} ${(percent * 100).toFixed(0)}%`
//                   }
//                 >
//                   {chartData.map((entry, index) => (
//                     <Cell
//                       key={`cell-${index}`}
//                       fill={COLORS[index % COLORS.length]}
//                     />
//                   ))}
//                 </Pie>
//                 <Tooltip
//                   contentStyle={{
//                     backgroundColor: isDarkTheme ? "#1f2937" : "#ffffff", // gray-800 or white
//                     borderColor: isDarkTheme ? "#374151" : "#e5e7eb", // gray-700 or gray-200
//                   }}
//                   itemStyle={{ color: isDarkTheme ? "#ffffff" : "#000000" }}
//                 />
//                 <Legend
//                   wrapperStyle={{ color: isDarkTheme ? "#f3f4f6" : "#111827" }} // text-gray-100 or text-gray-900
//                 />
//               </PieChart>
//             </ResponsiveContainer>
//           </div>
//         </div>
//       </>
//     );
//   };

//   return (
//     <div className="pt-24 p-4 min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-200">
//       <div className="max-w-4xl mx-auto">
//         <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white flex items-center">
//           <History className="w-6 h-6 mr-2" /> Past Analysis History
//         </h2>
//         <p className="text-gray-600 dark:text-gray-300 mb-8">
//           This section displays the most recent 20 predictions logged from your
//           secure PostgreSQL (Neon DB) instance.
//         </p>

//         {/* Render the dynamic content */}
//         {renderContent()}
//       </div>
//     </div>
//   );
// };

// export default HistoryPage;




// import React, { useState, useEffect } from "react";
// import { History } from "lucide-react";
// // FIX: Using the correct relative path from 'pages/' up to 'src/'
// import { API_BASE_URL, useClerkAuth } from "../constants.js";
// // Import recharts components
// import {
//   PieChart,
//   Pie,
//   Cell,
//   Tooltip,
//   Legend,
//   ResponsiveContainer,
// } from "recharts";

// const HistoryPage = ({ currentPage, isDarkTheme }) => {
//   // State for storing history, loading status, and errors
//   const [history, setHistory] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [error, setError] = useState(null);

//   // Get auth token for the API request
//   const { authToken } = useClerkAuth();

//   // This effect will run when the component loads *and* when currentPage changes
//   useEffect(() => {
//     // Only fetch history if this page is the one being viewed
//     if (currentPage === "history") {
//       fetchHistory();
//     }
//   }, [currentPage]); // Dependency array ensures this runs when page becomes active

//   const fetchHistory = async () => {
//     setIsLoading(true);
//     setError(null);
//     try {
//       // *** FIX: Add a dynamic timestamp to bust the browser cache ***
//       const cacheBustingUrl = `${API_BASE_URL}/history?_=${new Date().getTime()}`;

//       const response = await fetch(cacheBustingUrl, {
//         cache: "no-store", // Extra instruction to not cache
//         headers: {
//           Authorization: `Bearer ${authToken}`,
//           "Cache-Control": "no-cache",
//           Pragma: "no-cache",
//         },
//       });

//       if (!response.ok) {
//         const errData = await response.json();
//         throw new Error(
//           errData.error || "Failed to fetch history from the server."
//         );
//       }

//       const data = await response.json();
//       setHistory(data);
//     } catch (err) {
//       setError(err.message || "An unknown error occurred.");
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // --- Pie Chart Data Preparation ---
//   // This will re-calculate every time history changes
//   const chartData = [
//     {
//       name: "Real",
//       value: history.filter((item) => item.label === "Real").length,
//     },
//     {
//       name: "Fake",
//       value: history.filter((item) => item.label === "Fake").length,
//     },
//   ];
//   const COLORS = ["#10B981", "#EF4444"]; // Green-500, Red-500
//   // ----------------------------------

//   // Helper component to show the correct content
//   const renderContent = () => {
//     if (isLoading) {
//       return (
//         <div className="text-center text-gray-500 dark:text-gray-400 py-10">
//           <p>Loading history...</p>
//         </div>
//       );
//     }

//     if (error) {
//       return (
//         <div className="text-center text-red-500 dark:text-red-400 py-10">
//           <p>Error: {error}</p>
//         </div>
//       );
//     }

//     if (history.length === 0) {
//       return (
//         <div className="text-center text-gray-500 dark:text-gray-400 py-10">
//           <p>No prediction history found. Make a prediction to see it here!</p>
//         </div>
//       );
//     }

//     // If we have data, render the table
//     return (
//       <>
//         {/* History Table */}
//         <div className="bg-white dark:bg-gray-900 shadow-xl rounded-xl overflow-x-auto border border-gray-100 dark:border-gray-800">
//           <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800">
//             <thead className="bg-gray-50 dark:bg-gray-800">
//               <tr>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
//                   Date/Time
//                 </th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
//                   Input
//                 </th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
//                   Result
//                 </th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
//                   Confidence
//                 </th>
//               </tr>
//             </thead>
//             <tbody className="bg-white dark:bg-gray-950 divide-y divide-gray-200 dark:divide-gray-800">
//               {history.map((item) => (
//                 <tr
//                   key={item.id}
//                   className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
//                 >
//                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
//                     {item.date}
//                   </td>
//                   <td
//                     className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-200 truncate max-w-xs"
//                     title={item.url}
//                   >
//                     {/* This now correctly shows the truncated text or the URL */}
//                     {item.url}
//                   </td>
//                   <td
//                     className={`px-6 py-4 whitespace-nowrap text-sm font-bold ${
//                       item.label === "Real"
//                         ? "text-green-600 dark:text-green-400"
//                         : "text-red-600 dark:text-red-400"
//                     }`}
//                   >
//                     {item.label}
//                   </td>
//                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-200">
//                     {(item.confidence * 100).toFixed(2)}%
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>

//         {/* --- Pie Chart Section --- */}
//         <div className="mt-12 p-6 bg-white dark:bg-gray-900 rounded-xl shadow-2xl border border-gray-100 dark:border-gray-800">
//           <h3 className="text-2xl font-semibold mb-4 text-green-700 dark:text-green-500">
//             History Breakdown
//           </h3>
//           <div style={{ width: "100%", height: 300 }}>
//             <ResponsiveContainer>
//               <PieChart>
//                 <Pie
//                   data={chartData}
//                   cx="50%"
//                   cy="50%"
//                   labelLine={false}
//                   outerRadius={100}
//                   fill="#8884d8"
//                   dataKey="value"
//                   label={({ name, percent }) =>
//                     `${name} ${(percent * 100).toFixed(0)}%`
//                   }
//                 >
//                   {chartData.map((entry, index) => (
//                     <Cell
//                       key={`cell-${index}`}
//                       fill={COLORS[index % COLORS.length]}
//                     />
//                   ))}
//                 </Pie>
//                 <Tooltip
//                   contentStyle={{
//                     backgroundColor: isDarkTheme ? "#1f2937" : "#ffffff", // gray-800 or white
//                     borderColor: isDarkTheme ? "#374151" : "#e5e7eb", // gray-700 or gray-200
//                   }}
//                   itemStyle={{ color: isDarkTheme ? "#ffffff" : "#000000" }}
//                 />
//                 <Legend
//                   wrapperStyle={{ color: isDarkTheme ? "#f3f4f6" : "#111827" }} // text-gray-100 or text-gray-900
//                 />
//               </PieChart>
//             </ResponsiveContainer>
//           </div>
//         </div>
//       </>
//     );
//   };

//   return (
//     <div className="pt-24 p-4 min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-200">
//       <div className="max-w-4xl mx-auto">
//         <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white flex items-center">
//           <History className="w-6 h-6 mr-2" /> Past Analysis History
//         </h2>
//         <p className="text-gray-600 dark:text-gray-300 mb-8">
//           This section displays the most recent 20 predictions logged from your
//           secure PostgreSQL (Neon DB) instance.
//         </p>

//         {/* Render the dynamic content */}
//         {renderContent()}
//       </div>
//     </div>
//   );
// };

// export default HistoryPage;




import React, { useState, useEffect } from "react";
import { History } from "lucide-react";
// FIX: Using the correct relative path from 'pages/' up to 'src/'
import { API_BASE_URL, useClerkAuth } from "@/constants.js";
// Import recharts components
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const HistoryPage = ({ currentPage, isDarkTheme }) => {
  // State for storing history, loading status, and errors
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Get auth token for the API request
  const { authToken } = useClerkAuth();

  // This effect will run when the component loads *and* when currentPage changes
  useEffect(() => {
    // Only fetch history if this page is the one being viewed
    if (currentPage === "history") {
      fetchHistory();
    }
  }, [currentPage]); // Dependency array ensures this runs when page becomes active

  const fetchHistory = async () => {
    setIsLoading(true);
    setError(null);
    try {
      // *** FIX: Add a dynamic timestamp to bust the browser cache ***
      const cacheBustingUrl = `${API_BASE_URL}/history?_=${new Date().getTime()}`;

      const response = await fetch(cacheBustingUrl, {
        cache: "no-store", // Extra instruction to not cache
        headers: {
          Authorization: `Bearer ${authToken}`,
          "Cache-Control": "no-cache",
          Pragma: "no-cache",
        },
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(
          errData.error || "Failed to fetch history from the server."
        );
      }

      const data = await response.json();
      setHistory(data);
    } catch (err) {
      setError(err.message || "An unknown error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  // --- Pie Chart Data Preparation ---
  // This will re-calculate every time history changes
  const chartData = [
    {
      name: "Real",
      value: history.filter((item) => item.label === "Real").length,
    },
    {
      name: "Fake",
      value: history.filter((item) => item.label === "Fake").length,
    },
  ];
  const COLORS = ["#10B981", "#EF4444"]; // Green-500, Red-500
  // ----------------------------------

  // Helper component to show the correct content
  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="text-center text-gray-500 dark:text-gray-400 py-10">
          <p>Loading history...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="text-center text-red-500 dark:text-red-400 py-10">
          <p>Error: {error}</p>
        </div>
      );
    }

    if (history.length === 0) {
      return (
        <div className="text-center text-gray-500 dark:text-gray-400 py-10">
          <p>No prediction history found. Make a prediction to see it here!</p>
        </div>
      );
    }

    // If we have data, render the table
    return (
      <>
        {/* History Table */}
        <div className="bg-white dark:bg-gray-900 shadow-xl rounded-xl overflow-x-auto border border-gray-100 dark:border-gray-800">
          <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-800">
            <thead className="bg-gray-50 dark:bg-gray-800">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Date/Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Input
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Result
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Confidence
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-950 divide-y divide-gray-200 dark:divide-gray-800">
              {history.map((item) => (
                <tr
                  key={item.id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {/* FIX: Convert ISO string to local readable format */}
                    {new Date(item.date + "Z").toLocaleString()}
                  </td>
                  <td
                    className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-gray-200 truncate max-w-xs"
                    title={item.url}
                  >
                    {/* This now correctly shows the truncated text or the URL */}
                    {item.url}
                  </td>
                  <td
                    className={`px-6 py-4 whitespace-nowrap text-sm font-bold ${
                      item.label === "Real"
                        ? "text-green-600 dark:text-green-400"
                        : "text-red-600 dark:text-red-400"
                    }`}
                  >
                    {item.label}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-200">
                    {(item.confidence * 100).toFixed(2)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* --- Pie Chart Section --- */}
        <div className="mt-12 p-6 bg-white dark:bg-gray-900 rounded-xl shadow-2xl border border-gray-100 dark:border-gray-800">
          <h3 className="text-2xl font-semibold mb-4 text-green-700 dark:text-green-500">
            History Breakdown
          </h3>
          <div style={{ width: "100%", height: 300 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) =>
                    `${name} ${(percent * 100).toFixed(0)}%`
                  }
                >
                  {chartData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: isDarkTheme ? "#1f2937" : "#ffffff", // gray-800 or white
                    borderColor: isDarkTheme ? "#374151" : "#e5e7eb", // gray-700 or gray-200
                  }}
                  itemStyle={{ color: isDarkTheme ? "#ffffff" : "#000000" }}
                />
                <Legend
                  wrapperStyle={{ color: isDarkTheme ? "#f3f4f6" : "#111827" }} // text-gray-100 or text-gray-900
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </>
    );
  };

  return (
    <div className="pt-24 p-4 min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-200">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-white flex items-center">
          <History className="w-6 h-6 mr-2" /> Past Analysis History
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-8">
          This section displays the most recent 20 predictions logged from your
          secure PostgreSQL (Neon DB) instance.
        </p>

        {/* Render the dynamic content */}
        {renderContent()}
      </div>
    </div>
  );
};

export default HistoryPage;
