import React from "react";

const ContactPage = () => {
  return (
    <div className="space-y-6 text-center">
      <h2 className="text-3xl font-semibold">Contact Us</h2>
      <p className="text-lg text-gray-600 max-w-2xl mx-auto">
        Feel free to reach out via the form below or through social media.
      </p>
      <div className="space-y-6">
        <img
          src="contact.jpg"
          alt="Contact 1"
          className="rounded-lg shadow-md mx-auto"
        />
        <img
          src="cont.jpg"
          alt="Contact 2"
          className="rounded-lg shadow-md mx-auto"
        />
      </div>
    </div>
  );
};

export default ContactPage;
