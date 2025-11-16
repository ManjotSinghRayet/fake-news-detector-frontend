import React from "react";
import { ShieldCheck, History, Info, Home, Sun, Moon } from "lucide-react";
// FIX: Using an absolute path from the 'src' root for robust path resolution in Vite
import { textGlowStyle } from "../constants.js";

const Navbar = ({ currentPage, setCurrentPage, isDarkTheme}) => (
  <nav className="fixed top-0 left-0 right-0 z-10 bg-white/95 dark:bg-gray-950/90 shadow-lg dark:shadow-2xl backdrop-blur-sm">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex justify-between items-center h-16">
        {/* Logo (Factify) - Clicks go to Home */}
        <div
          className="flex-shrink-0 cursor-pointer"
          onClick={() => setCurrentPage("home")}
        >
          <div className="flex items-center space-x-2">
            <ShieldCheck
              className="w-6 h-6 text-green-600 dark:text-green-500"
              style={isDarkTheme ? textGlowStyle : {}}
            />
            <span
              className="text-xl font-extrabold text-gray-900 dark:text-white tracking-tight md:text-2xl"
              style={isDarkTheme ? textGlowStyle : {}}
            >
              Factify
            </span>
          </div>
        </div>

        {/* Navigation Links and Theme Switcher */}
        <div className="flex items-center space-x-2 sm:space-x-4">
          {[
            { name: "Home", page: "home", icon: Home },
            { name: "Predict", page: "predict", icon: ShieldCheck },
            { name: "History", page: "history", icon: History },
            { name: "About", page: "about", icon: Info },
          ].map((item) => (
            <a
              key={item.name}
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setCurrentPage(item.page);
              }}
              className={`flex items-center px-2 sm:px-3 py-2 text-sm font-medium rounded-md transition duration-150 ease-in-out ${
                currentPage === item.page
                  ? "bg-green-600 text-white shadow-md dark:bg-green-700"
                  : "text-gray-600 dark:text-gray-300 hover:bg-green-100 dark:hover:bg-gray-800 hover:text-green-600 dark:hover:text-green-300"
              } hover:shadow-lg`}
            >
              <item.icon className="w-4 h-4 mr-0 sm:mr-1" />
              <span className="hidden sm:inline">{item.name}</span>
            </a>
          ))}

          {/* Theme Switcher */}
          {/* <button
            onClick={toggleTheme}
            className="p-2 ml-1 sm:ml-4 rounded-full text-gray-600 dark:text-yellow-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors hover:scale-110"
            aria-label="Toggle Dark Mode"
          >
            {isDarkTheme ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button> */}
        </div>
      </div>
    </div>
  </nav>
);

export default Navbar;




// import React from "react";
// import { ShieldCheck, History, Info, Home, Sun, Moon } from "lucide-react";
// // FIX: Using the '@/' alias for robust path resolution
// import { textGlowStyle } from "@/constants.js";
// // NEW: Import Clerk's components
// import {
//   SignedIn,
//   SignedOut,
//   UserButton,
//   SignInButton,
// } from "@clerk/clerk-react";

// const Navbar = ({ currentPage, setCurrentPage, isDarkTheme, toggleTheme }) => (
//   <nav className="fixed top-0 left-0 right-0 z-10 bg-white/95 dark:bg-gray-950/90 shadow-lg dark:shadow-2xl backdrop-blur-sm">
//     <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//       <div className="flex justify-between items-center h-16">
//         {/* Logo (Factify) */}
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

//         {/* Navigation Links and Auth */}
//         <div className="flex items-center space-x-2 sm:space-x-4">
//           {/* Always-visible links */}
//           <a
//             href="#"
//             onClick={(e) => {
//               e.preventDefault();
//               setCurrentPage("home");
//             }}
//             className={`flex items-center px-2 sm:px-3 py-2 text-sm font-medium rounded-md transition duration-150 ease-in-out ${
//               currentPage === "home"
//                 ? "bg-green-600 text-white shadow-md dark:bg-green-700"
//                 : "text-gray-600 dark:text-gray-300 hover:bg-green-100 dark:hover:bg-gray-800 hover:text-green-600 dark:hover:text-green-300"
//             } hover:shadow-lg`}
//           >
//             <Home className="w-4 h-4 mr-0 sm:mr-1" />
//             <span className="hidden sm:inline">Home</span>
//           </a>
//           <a
//             href="#"
//             onClick={(e) => {
//               e.preventDefault();
//               setCurrentPage("about");
//             }}
//             className={`flex items-center px-2 sm:px-3 py-2 text-sm font-medium rounded-md transition duration-150 ease-in-out ${
//               currentPage === "about"
//                 ? "bg-green-600 text-white shadow-md dark:bg-green-700"
//                 : "text-gray-600 dark:text-gray-300 hover:bg-green-100 dark:hover:bg-gray-800 hover:text-green-600 dark:hover:text-green-300"
//             } hover:shadow-lg`}
//           >
//             <Info className="w-4 h-4 mr-0 sm:mr-1" />
//             <span className="hidden sm:inline">About</span>
//           </a>

//           {/* --- CLERK AUTHENTICATION --- */}
//           {/* These links ONLY show if the user is SIGNED IN */}
//           <SignedIn>
//             <a
//               href="#"
//               onClick={(e) => {
//                 e.preventDefault();
//                 setCurrentPage("predict");
//               }}
//               className={`flex items-center px-2 sm:px-3 py-2 text-sm font-medium rounded-md transition duration-150 ease-in-out ${
//                 currentPage === "predict"
//                   ? "bg-green-600 text-white shadow-md dark:bg-green-700"
//                   : "text-gray-600 dark:text-gray-300 hover:bg-green-100 dark:hover:bg-gray-800 hover:text-green-600 dark:hover:text-green-300"
//               } hover:shadow-lg`}
//             >
//               <ShieldCheck className="w-4 h-4 mr-0 sm:mr-1" />
//               <span className="hidden sm:inline">Predict</span>
//             </a>
//             <a
//               href="#"
//               onClick={(e) => {
//                 e.preventDefault();
//                 setCurrentPage("history");
//               }}
//               className={`flex items-center px-2 sm:px-3 py-2 text-sm font-medium rounded-md transition duration-150 ease-in-out ${
//                 currentPage === "history"
//                   ? "bg-green-600 text-white shadow-md dark:bg-green-700"
//                   : "text-gray-600 dark:text-gray-300 hover:bg-green-100 dark:hover:bg-gray-800 hover:text-green-600 dark:hover:text-green-300"
//               } hover:shadow-lg`}
//             >
//               <History className="w-4 h-4 mr-0 sm:mr-1" />
//               <span className="hidden sm:inline">History</span>
//             </a>
//           </SignedIn>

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

//           {/* This shows the user's profile picture if signed in */}
//           <SignedIn>
//             <UserButton afterSignOutUrl="/" />
//           </SignedIn>

//           {/* This shows a "Sign In" button if signed out */}
//           <SignedOut>
//             <SignInButton mode="modal">
//               <button className="ml-2 px-3 py-2 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700">
//                 Sign In
//               </button>
//             </SignInButton>
//           </SignedOut>
//           {/* --- END CLERK AUTH --- */}
//         </div>
//       </div>
//     </div>
//   </nav>
// );

// export default Navbar;


// import React from "react";
// import { ShieldCheck, History, Info, Home, Sun, Moon } from "lucide-react";
// // FIX: Using a stable relative path instead of the '@/' alias
// import { textGlowStyle } from "../constants.js";
// // NEW: Import Clerk's components
// import {
//   SignedIn,
//   SignedOut,
//   UserButton,
//   SignInButton,
// } from "@clerk/clerk-react";

// const Navbar = ({ currentPage, setCurrentPage, isDarkTheme, toggleTheme }) => (
//   <nav className="fixed top-0 left-0 right-0 z-10 bg-white/95 dark:bg-gray-950/90 shadow-lg dark:shadow-2xl backdrop-blur-sm">
//     <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//       <div className="flex justify-between items-center h-16">
//         {/* Logo (Factify) */}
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

//         {/* Navigation Links and Auth */}
//         <div className="flex items-center space-x-2 sm:space-x-4">
//           {/* Always-visible links */}
//           <a
//             href="#"
//             onClick={(e) => {
//               e.preventDefault();
//               setCurrentPage("home");
//             }}
//             className={`flex items-center px-2 sm:px-3 py-2 text-sm font-medium rounded-md transition duration-150 ease-in-out ${
//               currentPage === "home"
//                 ? "bg-green-600 text-white shadow-md dark:bg-green-700"
//                 : "text-gray-600 dark:text-gray-300 hover:bg-green-100 dark:hover:bg-gray-800 hover:text-green-600 dark:hover:text-green-300"
//             } hover:shadow-lg`}
//           >
//             <Home className="w-4 h-4 mr-0 sm:mr-1" />
//             <span className="hidden sm:inline">Home</span>
//           </a>
//           <a
//             href="#"
//             onClick={(e) => {
//               e.preventDefault();
//               setCurrentPage("about");
//             }}
//             className={`flex items-center px-2 sm:px-3 py-2 text-sm font-medium rounded-md transition duration-150 ease-in-out ${
//               currentPage === "about"
//                 ? "bg-green-600 text-white shadow-md dark:bg-green-700"
//                 : "text-gray-600 dark:text-gray-300 hover:bg-green-100 dark:hover:bg-gray-800 hover:text-green-600 dark:hover:text-green-300"
//             } hover:shadow-lg`}
//           >
//             <Info className="w-4 h-4 mr-0 sm:mr-1" />
//             <span className="hidden sm:inline">About</span>
//           </a>

//           {/* --- CLERK AUTHENTICATION --- */}
//           {/* These links ONLY show if the user is SIGNED IN */}
//           <SignedIn>
//             <a
//               href="#"
//               onClick={(e) => {
//                 e.preventDefault();
//                 setCurrentPage("predict");
//               }}
//               className={`flex items-center px-2 sm:px-3 py-2 text-sm font-medium rounded-md transition duration-150 ease-in-out ${
//                 currentPage === "predict"
//                   ? "bg-green-600 text-white shadow-md dark:bg-green-700"
//                   : "text-gray-600 dark:text-gray-300 hover:bg-green-100 dark:hover:bg-gray-800 hover:text-green-600 dark:hover:text-green-300"
//               } hover:shadow-lg`}
//             >
//               <ShieldCheck className="w-4 h-4 mr-0 sm:mr-1" />
//               <span className="hidden sm:inline">Predict</span>
//             </a>
//             <a
//               href="#"
//               onClick={(e) => {
//                 e.preventDefault();
//                 setCurrentPage("history");
//               }}
//               className={`flex items-center px-2 sm:px-3 py-2 text-sm font-medium rounded-md transition duration-150 ease-in-out ${
//                 currentPage === "history"
//                   ? "bg-green-600 text-white shadow-md dark:bg-green-700"
//                   : "text-gray-600 dark:text-gray-300 hover:bg-green-100 dark:hover:bg-gray-800 hover:text-green-600 dark:hover:text-green-300"
//               } hover:shadow-lg`}
//             >
//               <History className="w-4 h-4 mr-0 sm:mr-1" />
//               <span className="hidden sm:inline">History</span>
//             </a>
//           </SignedIn>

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

//           {/* This shows the user's profile picture if signed in */}
//           <SignedIn>
//             <UserButton afterSignOutUrl="/" />
//           </SignedIn>

//           {/* This shows a "Sign In" button if signed out */}
//           <SignedOut>
//             <SignInButton mode="modal">
//               <button className="ml-2 px-3 py-2 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700">
//                 Sign In
//               </button>
//             </SignInButton>
//           </SignedOut>
//           {/* --- END CLERK AUTH --- */}
//         </div>
//       </div>
//     </div>
//   </nav>
// );

// export default Navbar;