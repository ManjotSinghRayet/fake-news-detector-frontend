import React, { useState, useEffect } from "react";

const CursorGlow = ({ isDarkTheme }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Hide custom cursor on touch devices/small screens
    if (window.innerWidth < 768) return;

    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Hide on mobile/tablet (md:block ensures it's visible on desktop only)
  if (typeof window !== "undefined" && window.innerWidth < 768) return null;

  return (
    <div
      className={`fixed top-0 left-0 w-8 h-8 md:w-16 md:h-16 rounded-full pointer-events-none z-50 transition-transform duration-75 ease-out md:block hidden`}
      style={{
        transform: `translate(${position.x - 32}px, ${position.y - 32}px)`,
        background: isDarkTheme
          ? "rgba(16, 185, 129, 0.4)"
          : "rgba(16, 185, 129, 0.2)",
        filter: "blur(20px)",
        opacity: isDarkTheme ? 0.6 : 0.4,
      }}
    />
  );
};

export default CursorGlow;



