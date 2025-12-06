import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-800 py-6 mt-12">
      <div className="container mx-auto px-4 text-center text-gray-400">
        © {new Date().getFullYear()} Mahidi Hasan Supon — Built with React & Tailwind
      </div>
    </footer>
  );
};

export default Footer;
