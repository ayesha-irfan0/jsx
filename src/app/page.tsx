import React from "react";

const HomePage = () => {
  return (
    <div className="text-center space-y-6">
      <h2 className="text-3xl font-semibold">Welcome to My Website</h2>
      <p className="text-lg text-gray-600">
        This is a Next.js 15 + TailwindCSS + TypeScript project.
      </p>
      <img
        src="home.jpg"
        alt="Homepage"
        className="rounded-xl shadow-md mx-auto"
      />
    </div>
  );
};

export default HomePage;
