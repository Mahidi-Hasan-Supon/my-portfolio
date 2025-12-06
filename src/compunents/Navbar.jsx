import React, { useState } from "react";
import { motion } from "framer-motion";

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setOpen(false);
    }
  };

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 bg-gray-800/90 backdrop-blur-md shadow"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="text-xl font-bold">Mahidi Supon</div>
          <div className="text-sm text-gray-400 hidden md:block">MERN Stack Developer</div>
        </div>

        <div className="hidden md:flex items-center gap-6">
          {navItems.map((n) => (
            <button key={n.id} onClick={() => scrollTo(n.id)} className="hover:text-indigo-400">
              {n.label}
            </button>
          ))}
        </div>

        <div className="md:hidden">
          <button onClick={() => setOpen(!open)} className="p-2">
            <span className="sr-only">Toggle</span>
            <div className="w-6 h-0.5 bg-white mb-1"></div>
            <div className="w-6 h-0.5 bg-white mb-1"></div>
            <div className="w-6 h-0.5 bg-white"></div>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-gray-800/95 px-4 pb-4">
          {navItems.map((n) => (
            <div key={n.id} className="border-b border-gray-700 py-2">
              <button onClick={() => scrollTo(n.id)} className="w-full text-left">
                {n.label}
              </button>
            </div>
          ))}
        </div>
      )}
    </motion.nav>
  );
};

export default Navbar;
