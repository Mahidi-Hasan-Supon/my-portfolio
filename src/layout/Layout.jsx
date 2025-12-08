import React from "react";
import Navbar from "../compunents/Navbar";
import Hero from "../compunents/Hero";
import About from "../compunents/About";
import Skills from "../compunents/Skills";
import Education from "../compunents/Education";
import Experience from "../compunents/Experience";
import Projects from "../compunents/Projects";
import Contact from "../compunents/Contact";
import Footer from "../compunents/Footer";
import { Outlet } from "react-router";

const Layout = () => {
  return (
    <div className="bg-gray-900 text-white min-h-screen antialiased">
      <Navbar />
      <main className="pt-20">
        <Hero />
        <About />
        <Skills />
        <Education />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
