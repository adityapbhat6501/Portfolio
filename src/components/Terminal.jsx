import React, { useState, useRef, useEffect } from 'react';

// Define available commands and their responses
const COMMANDS = {
  help: [
    "Available commands:",
    "  whois [target] - Get information about me or my skills.",
    "  list --projects - View my project list.",
    "  contact - Display contact information.",
    "  clear - Clear the terminal screen.",
    "  reboot - Restart the portfolio sequence (re-run boot screen).",
  ],
  whois: [
    "ADI_INFO: Full Stack Developer specializing in React, DSA, and modern web architecture.",
    "EXPERTISE: Efficient algorithm implementation, component-based design, and robust testing.",
    "LOCATION: Remote / Digital Nomad (currently operating in system space).",
  ],
  'list --projects': [
    "PROJECT_DIR/CONTENTS:",
    "  1. Pathfinding Visualizer (DSA/Algorithms)",
    "  2. Sudoku Solver (Backtracking)",
    "  3. Portfolio Infrastructure (React/Tailwind/Retro-FX)",
    "Use 'contact' to request links or further details."
  ],
  contact: [
    "CONNECTION_ESTABLISHED:",
    "  Email: adi@developer.dev (Primary)",
    "  LinkedIn: /in/adi-dev (Professional Network)",
    "  GitHub: /adi-code-base (Source Code Repository)",
  ],
  reboot: ["SYSTEM: Initiating sequence restart...", "SYSTEM: Please wait..."],
};

const Terminal = ({ onReboot }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    "INITIALIZING ADI-CLI v3.1.0...",
    "TYPE 'help' FOR COMMAND LIST.",
    " ",
  ]);
  const historyEndRef = useRef(null);

  // Scroll to the bottom of the terminal history on update
  useEffect(() => {
    historyEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  // Command processing logic
  const handleCommand = (e) => {
    e.preventDefault();
    const command = input.toLowerCase().trim();
    if (!command) return;

    // Add user input to history
    setHistory((prev) => [...prev, `ADI@PORTFOLIO:~$ ${command}`]);
    setInput('');

    // Process special commands
    if (command === 'clear') {
      setHistory([]);
      return;
    }
    if (command === 'reboot') {
        // Handle the reboot command
        setHistory((prev) => [...prev, ...COMMANDS.reboot, " "]);
        setTimeout(() => {
            // This is the function passed down from App.js
            if (onReboot) onReboot(); 
        }, 1500); 
        return;
    }

    // Process general commands
    const response = COMMANDS[command] || [`ERROR: Command '${command}' not found. Type 'help'.`];
    
    // Add system response and a spacer line to history
    setHistory((prev) => [...prev, ...response, " "]);
  };

  return (
    <section id="terminal" className="retro-box-bw p-6 md:p-10">
      
      {/* Title */}
      <h2 className="text-4xl border-b-4 border-dashed border-black/40 pb-2 mb-6 uppercase">
        Interactive Terminal<span className="blinking-cursor">_</span>
      </h2>
      
      {/* Reduced height from h-96 to h-64 */}
      <div className="bg-stone-100 p-4 border-2 border-black/60 shadow-inner font-mono text-sm leading-snug h-64 overflow-y-scroll">
        
        {/* Terminal History */}
        {history.map((line, index) => (
          <pre 
            key={index} 
            className="whitespace-pre-wrap"
            // Style command lines (starting with ADI@PORTFOLIO) differently
            style={{ color: line.startsWith('ADI@PORTFOLIO') ? '#000000' : '#333333' }}
          >
            {line}
          </pre>
        ))}
        
        <div ref={historyEndRef} />
      </div>

      {/* Input Form */}
      <form onSubmit={handleCommand} className="mt-4 flex">
        <label htmlFor="cli-input" className="font-mono text-base text-black/80 mr-2 flex-shrink-0">
          ADI@PORTFOLIO:~$
        </label>
        <input
          id="cli-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          autoFocus
          className="flex-grow bg-stone-100 border-none outline-none font-mono text-base text-black/90 caret-black"
          placeholder="Type command here..."
        />
        <button type="submit" hidden></button>
      </form>

      <p className="mt-6 text-sm text-black/80 leading-relaxed">
          This simulated interface provides quick access to key information. For direct conversation, please use the provided contact methods.
      </p>
    </section>
  );
};

export default Terminal;