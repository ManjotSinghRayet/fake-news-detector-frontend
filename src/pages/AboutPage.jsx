// import React from "react";
// import { Info } from "lucide-react";

// // --- Placeholder for Feedback Form (Formspree Removed) ---
// const FeedbackPlaceholder = () => (
//   <div className="mt-10 p-6 bg-white dark:bg-gray-900 rounded-xl shadow-md border border-gray-200 dark:border-gray-800">
//     <h3 className="text-2xl font-semibold mb-4 text-green-700 dark:text-green-500">
//       Provide Feedback
//     </h3>
//     <p className="text-base text-gray-700 dark:text-gray-300">
//       **FORM DISABLED:** This section is ready for Formspree integration. Once
//       the rest of the application is running, you can re-enable the feedback
//       form here.
//     </p>
//   </div>
// );
// // --------------------------------------------------------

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
//             <strong>Framework:</strong> React (Component-Based) for a dynamic
//             and modern user experience.
//           </li>
//           <li>
//             <strong>Styling:</strong> Tailwind CSS for responsive design,
//             ensuring a clean and accessible interface on all devices.
//           </li>
//           <li>
//             <strong>Authentication:</strong> Placeholder for Clerk integration
//             to handle secure user access.
//           </li>
//         </ul>
//       </div>

//       {/* Authorship */}
//       <p className="text-lg text-gray-600 dark:text-gray-400 pt-4">
//         This project was developed as a minor project submission, combining
//         machine learning, backend API development, and modern web frontend
//         design.
//       </p>

//       {/* Feedback Form (Disabled) */}
//       <FeedbackPlaceholder />
//     </div>
//   </div>
// );

// export default AboutPage;

// import React, { useState } from "react";
// import { Info, Send } from "lucide-react";

// // --- Feedback Form Component ---
// // We create a new component here to keep the logic clean
// const FeedbackForm = () => {
//   const [status, setStatus] = useState(null); // 'success', 'error', or null

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const form = e.target;
//     const data = new FormData(form);

//     // ------------------------------------------------------------------
//     // VITAL: Replace this placeholder with your actual Formspree endpoint URL
//     // ------------------------------------------------------------------
//     const FORMSPREE_URL = "https://formspree.io/f/xwpabpgz";

//     if (FORMSPREE_URL === "https://formspree.io/f/xwpabpgz") {
//       console.error("Formspree URL is still a placeholder.");
//       setStatus("error_placeholder");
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
//         // Handle server-side errors from Formspree
//         setStatus("error");
//       }
//     } catch (error) {
//       // Handle network errors
//       console.error("Form submission error:", error);
//       setStatus("error");
//     }
//   };

//   return (
//     <div className="mt-10 p-6 sm:p-8 bg-white dark:bg-gray-900 rounded-xl shadow-md border border-gray-200 dark:border-gray-800">
//       <h3 className="text-2xl font-semibold mb-4 text-green-700 dark:text-green-500">
//         Provide Feedback
//       </h3>

//       <div className="grid md:grid-cols-2 gap-8 items-center">
//         {/* Animated Icon (Left Side) - Hidden on mobile */}
//         <div className="hidden md:flex justify-center items-center">
//           <Send
//             className="w-48 h-48 text-green-600/20 dark:text-green-500/20 animate-pulse"
//             strokeWidth={1}
//           />
//         </div>

//         {/* Form (Right Side) */}
//         <div>
//           <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
//             Help us improve Factify! Submissions are sent securely using
//             Formspree.
//           </p>

//           <form onSubmit={handleSubmit} className="space-y-4">
//             <div>
//               <label
//                 htmlFor="email"
//                 className="block text-sm font-medium text-gray-700 dark:text-gray-300"
//               >
//                 Email Address
//               </label>
//               <input
//                 type="email"
//                 name="email"
//                 id="email"
//                 required
//                 className="mt-1 block w-full p-2 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 dark:bg-gray-800 dark:text-white"
//               />
//             </div>
//             <div>
//               <label
//                 htmlFor="message"
//                 className="block text-sm font-medium text-gray-700 dark:text-gray-300"
//               >
//                 Your Feedback
//               </label>
//               <textarea
//                 id="message"
//                 name="message"
//                 rows="4"
//                 required
//                 className="mt-1 block w-full p-2 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 dark:bg-gray-800 dark:text-white resize-y"
//               ></textarea>
//             </div>

//             <button
//               type="submit"
//               className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-800 transition duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transform hover:scale-[1.01]"
//             >
//               Send Feedback
//             </button>
//           </form>

//           {/* Form Status Messages */}
//           {status === "success" && (
//             <p className="mt-4 p-3 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 rounded-md">
//               Thank you for your feedback!
//             </p>
//           )}
//           {status === "error" && (
//             <p className="mt-4 p-3 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 rounded-md">
//               Something went wrong. Please try again later.
//             </p>
//           )}
//           {status === "error_placeholder" && (
//             <p className="mt-4 p-3 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 rounded-md">
//               Error: Formspree URL is not set up in the code.
//             </p>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// // --- Main About Page Component ---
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
//             <strong>Framework:</strong> React (Component-Based) for a dynamic
//             and modern user experience.
//           </li>
//           <li>
//             <strong>Styling:</strong> Tailwind CSS for responsive design,
//             ensuring a clean and accessible interface on all devices.
//           </li>
//           <li>
//             <strong>Authentication:</strong> Placeholder for Clerk integration
//             to handle secure user access.
//           </li>
//         </ul>
//       </div>

//       <p className="text-lg text-gray-600 dark:text-gray-400 pt-4">
//         This project was developed as a minor project submission, combining
//         machine learning, backend API development, and modern web frontend
//         design.
//       </p>

//       {/* Render the new FeedbackForm component */}
//       <FeedbackForm />
//     </div>
//   </div>
// );

// export default AboutPage;

// import React, { useState } from "react";
// import { Info, Send } from "lucide-react";

// // --- Feedback Form Component ---
// // We create a new component here to keep the logic clean
// const FeedbackForm = () => {
//   const [status, setStatus] = useState(null); // 'success', 'error', or null

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const form = e.target;
//     const data = new FormData(form);

//     // Using your provided Formspree endpoint
//     const FORMSPREE_URL = "https://formspree.io/f/xwpabpgz";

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
//         // Handle server-side errors from Formspree
//         setStatus("error");
//       }
//     } catch (error) {
//       // Handle network errors
//       console.error("Form submission error:", error);
//       setStatus("error");
//     }
//   };

//   return (
//     <div className="mt-10 p-6 sm:p-8 bg-white dark:bg-gray-900 rounded-xl shadow-md border border-gray-200 dark:border-gray-800">
//       <h3 className="text-2xl font-semibold mb-4 text-green-700 dark:text-green-500">
//         Provide Feedback
//       </h3>

//       <div className="grid md:grid-cols-2 gap-8 items-center">
//         {/* Animated Icon (Left Side) - Hidden on mobile */}
//         <div className="hidden md:flex justify-center items-center">
//           {/* This is a simple, pulsing SVG animation */}
//           <Send
//             className="w-48 h-48 text-green-600/20 dark:text-green-500/20 animate-pulse"
//             strokeWidth={1}
//           />
//         </div>

//         {/* Form (Right Side) */}
//         <div>
//           <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
//             Help us improve Factify! Submissions are sent securely using
//             Formspree.
//           </p>

//           <form onSubmit={handleSubmit} className="space-y-4">
//             <div>
//               <label
//                 htmlFor="email"
//                 className="block text-sm font-medium text-gray-700 dark:text-gray-300"
//               >
//                 Email Address
//               </label>
//               <input
//                 type="email"
//                 name="email"
//                 id="email"
//                 required
//                 className="mt-1 block w-full p-2 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 dark:bg-gray-800 dark:text-white"
//               />
//             </div>
//             <div>
//               <label
//                 htmlFor="message"
//                 className="block text-sm font-medium text-gray-700 dark:text-gray-300"
//               >
//                 Your Feedback
//               </label>
//               <textarea
//                 id="message"
//                 name="message"
//                 rows="4"
//                 required
//                 className="mt-1 block w-full p-2 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 dark:bg-gray-800 dark:text-white resize-y"
//               ></textarea>
//             </div>

//             <button
//               type="submit"
//               className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-800 transition duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transform hover:scale-[1.01]"
//             >
//               Send Feedback
//             </button>
//           </form>

//           {/* Form Status Messages */}
//           {status === "success" && (
//             <p className="mt-4 p-3 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 rounded-md">
//               Thank you for your feedback!
//             </p>
//           )}
//           {status === "error" && (
//             <p className="mt-4 p-3 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 rounded-md">
//               Something went wrong. Please try again later.
//             </p>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// // --- Main About Page Component ---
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
//             <strong>Framework:</strong> React (Component-Based) for a dynamic
//             and modern user experience.
//           </li>
//           <li>
//             <strong>Styling:</strong> Tailwind CSS for responsive design,
//             ensuring a clean and accessible interface on all devices.
//           </li>
//           <li>
//             <strong>Authentication:</strong> Placeholder for Clerk integration
//             to handle secure user access.
//           </li>
//         </ul>
//       </div>

//       <p className="text-lg text-gray-600 dark:text-gray-400 pt-4">
//         This project was developed as a minor project submission, combining
//         machine learning, backend API development, and modern web frontend
//         design.
//       </p>

//       {/* Render the new FeedbackForm component */}
//       <FeedbackForm />
//     </div>
//   </div>
// );

// export default AboutPage;

import React, { useState } from "react";
import { Info } from "lucide-react";
// We no longer need to import the image, as it's in the 'public' folder.

// --- Feedback Form Component ---
const FeedbackForm = () => {
  const [status, setStatus] = useState(null); // 'success', 'error', or null

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const data = new FormData(form);

    // Using your provided Formspree endpoint
    const FORMSPREE_URL = "https://formspree.io/f/xwpabpgz";

    try {
      const response = await fetch(FORMSPREE_URL, {
        method: "POST",
        body: data,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setStatus("error");
    }
  };

  return (
    <div className="mt-10 p-6 sm:p-8 bg-white dark:bg-gray-900 rounded-xl shadow-md border border-gray-200 dark:border-gray-800">
      <h3 className="text-2xl font-semibold mb-4 text-green-700 dark:text-green-500">
        Provide Feedback
      </h3>

      <div className="grid md:grid-cols-2 gap-8 items-center">
        {/* New 3D Image (Left Side) - Hidden on mobile */}
        <div className="hidden md:flex justify-center items-center p-4">
          <img
            // FIX: Pointing directly to the 'public' folder URL
            src="/revenue-i1.png"
            alt="Man providing feedback on laptop"
            className="max-w-full h-auto rounded-lg object-contain" // Ensures image scales responsively
          />
        </div>

        {/* Form (Right Side) */}
        <div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Help us improve Factify! Submissions are sent securely using
            Formspree.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                Email Address
              </label>
              <input
                type="email"
                name="email"
                id="email"
                required
                className="mt-1 block w-full p-2 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 dark:bg-gray-800 dark:text-white"
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300"
              >
                Your Feedback
              </label>
              <textarea
                id="message"
                name="message"
                rows="4"
                required
                className="mt-1 block w-full p-2 border border-gray-300 dark:border-gray-700 rounded-md shadow-sm focus:ring-green-500 focus:border-green-500 dark:bg-gray-800 dark:text-white resize-y"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 dark:bg-green-700 dark:hover:bg-green-800 transition duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transform hover:scale-[1.01]"
            >
              Send Feedback
            </button>
          </form>

          {/* Form Status Messages */}
          {status === "success" && (
            <p className="mt-4 p-3 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 rounded-md">
              Thank you for your feedback!
            </p>
          )}
          {status === "error" && (
            <p className="mt-4 p-3 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 rounded-md">
              Something went wrong. Please try again later.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

// --- Main About Page Component ---
const AboutPage = () => (
  <div className="pt-24 p-4 min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-200">
    <div className="max-w-4xl mx-auto space-y-8">
      <h2 className="text-3xl font-bold text-gray-800 dark:text-white flex items-center">
        <Info className="w-6 h-6 mr-2" /> About Factify and the Technology Stack
      </h2>

      {/* Backend Section */}
      <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-xl shadow-md border border-gray-200 dark:border-gray-800">
        <h3 className="text-2xl font-semibold mb-3 text-green-700 dark:text-green-500">
          Backend: Flask, SVM, & Data
        </h3>
        <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2">
          <li>
            <strong>Framework:</strong> Python Flask REST API for lightweight
            and fast serving of the model.
          </li>
          <li>
            <strong>Model:</strong> Support Vector Machine (SVM) Classifier,
            trained using TF-IDF text features, achieving high performance.
          </li>
          <li>
            <strong>Data Extraction:</strong> Utilizes `newspaper3k` and
            `BeautifulSoup` for robust URL content scraping.
          </li>
          <li>
            <strong>Database:</strong> PostgreSQL (Neon DB) is used for secure
            logging of all prediction queries and results.
          </li>
        </ul>
      </div>

      {/* Frontend Section */}
      <div className="bg-gray-50 dark:bg-gray-900 p-6 rounded-xl shadow-md border border-gray-200 dark:border-gray-800">
        <h3 className="text-2xl font-semibold mb-3 text-green-700 dark:text-green-500">
          Frontend: React and UI/UX
        </h3>
        <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-2">
          <li>
            <strong>Framework:</strong> React (Component-Based) for a dynamic
            and modern user experience.
          </li>
          <li>
            <strong>Styling:</strong> Tailwind CSS for responsive design,
            ensuring a clean and accessible interface on all devices.
          </li>
        </ul>
      </div>

      <p className="text-lg text-gray-600 dark:text-gray-400 pt-4">
        This project was developed as a minor project submission, combining
        machine learning, backend API development, and modern web frontend
        design.
      </p>

      {/* Render the new FeedbackForm component */}
      <FeedbackForm />
    </div>
  </div>
);

export default AboutPage;
