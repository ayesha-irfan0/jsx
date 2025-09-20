import React from "react";

const AboutPage = () => {
  return (
    <div className="space-y-6 text-center">
      <h2 className="text-3xl font-semibold">About Us</h2>
      <p className="text-lg text-gray-600 max-w-2xl mx-auto">
        We are building modern web apps with Next.js and TailwindCSS.
      </p>
      <div className="space-y-6">
        <img
          src="aboutt.jpg"
          alt="About 1"
          className="rounded-lg shadow-md mx-auto"
        />
        <img
          src="about.jpg"
          alt="About 2"
          className="rounded-lg shadow-md mx-auto"
        />
      </div>
    </div>
  );
};

export default AboutPage;
