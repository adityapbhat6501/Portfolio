import React from "react";
import PlaySound from "./PlaySound"; // Make sure this path is correct

const Header = () => {
  return (
    <header className="w-full max-w-6xl mx-auto mb-10">
      <div className="flex flex-col md:flex-row justify-between items-center border-b-4 border-black pb-4">
        <h1 className="text-4xl md:text-6xl font-bold uppercase tracking-widest mb-4 md:mb-0">
          ADITYA BHAT<span className="blinking-cursor">_</span>
        </h1>
        <nav className="flex space-x-2 md:space-x-4 text-xl">
          <PlaySound>
            <a href="#about" className="brick-button p-2 px-4 bg-gray-800 hover:bg-gray-700">
              /ABOUT
            </a>
          </PlaySound>
          <PlaySound>
            <a href="#skills" className="brick-button p-2 px-4 bg-gray-800 hover:bg-gray-700">
              /SKILLS
            </a>
          </PlaySound>
          <PlaySound>
            <a href="#projects" className="brick-button p-2 px-4 bg-gray-800 hover:bg-gray-700">
              /PROJECTS
            </a>
          </PlaySound>
          <PlaySound>
            <a href="#contact" className="brick-button p-2 px-4 bg-gray-800 hover:bg-gray-700">
              /CONTACT
            </a>
          </PlaySound>
        </nav>
      </div>
    </header>
  );
};

export default Header;
