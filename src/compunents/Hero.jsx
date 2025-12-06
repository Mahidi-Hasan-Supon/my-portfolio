import React from "react";
import Marquee from "react-fast-marquee";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center">
      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Hi, I'm Mahidi Hasan Supon</h1>
          <p className="text-gray-300 mb-6">
            MERN Stack Developer — building responsive and accessible web apps with React & Tailwind.
          </p>

          <div className="flex gap-3 items-center">
            <a
              href="https://drive.google.com/uc?export=download&id=1s-cmOIA91Hkq6gao-zZ8HH7ECqQILeJ5"
              target="_blank"
              rel="noreferrer"
              className="bg-indigo-600 px-5 py-3 rounded font-medium hover:bg-indigo-500"
            >
              Download Resume
            </a>

            <div className="flex gap-3">
              {/* Social links - replace hrefs */}
              <a href="https://github.com/Mahidi-Hasan-Supon" target="_blank" rel="noreferrer" className="text-gray-300 hover:text-white">GitHub</a>
              <a href="https://www.linkedin.com/in/mahidi-hasan-supon/" target="_blank" rel="noreferrer" className="text-gray-300 hover:text-white">LinkedIn</a>
        
            </div>
          </div>
        </div>

        <div className="flex justify-center md:justify-end">
          <img
            src="/profile.jpg"
            alt="profile"
            className="w-56 h-56 md:w-72 md:h-72 rounded-full object-cover border-4 border-indigo-600 shadow-lg"
          />
        </div>

        <div className="md:col-span-2 mt-8">
          <Marquee gradient={false} speed={50} className="text-indigo-400">
            React · JavaScript · Tailwind · Framer Motion · HTML · CSS   · MongoDB · Express js · node js Accessibility · Responsive Design
          </Marquee>
        </div>
      </div>
    </section>
  );
};

export default Hero;
