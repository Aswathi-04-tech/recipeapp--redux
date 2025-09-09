import React from "react";

const Footer = () => {
  return (
    <footer className="bg-red-800 text-gray-300 py-6 text-center">
      <p className="text-sm">
        &copy; {new Date().getFullYear()} Recipe Book. All rights reserved.
      </p>
      <p className="text-sm mt-1">
        Contact: info@recipebook.com | +91 1234567890
      </p>
    </footer>
  );
};

export default Footer;
