import React from "react";

const Games = () => {
  const gamesList = [
    {
      title: "Pathfinding Visualizer",
      description: "A tool demonstrating **Graph Traversal** algorithms like Dijkstra's and A* for optimal pathfinding logic.",
      dsaConcept: "Graph Traversal, Priority Queue",
      link: "#" // Replace with your actual game link
    },
    {
      title: "Minesweeper Logic",
      description: "A classic game implementing **Recursion (DFS)** to reveal empty cells and manage complex **2D Array** state.",
      dsaConcept: "2D Arrays, Recursion",
      link: "#" // Replace with your actual game link
    },
    {
      title: "Sudoku Solver",
      description: "An engine using **Backtracking** to solve standard Sudoku puzzles, illustrating depth-first search constraints.",
      dsaConcept: "Backtracking, Constraint Satisfaction",
      link: "#" // Replace with your actual game link
    },
  ];

  return (
    <section id="games" className="retro-box-bw p-6 md:p-10">
      
      {/* Title with retro styling */}
      <h2 className="text-4xl border-b-4 border-dashed border-gray-400 pb-2 mb-6 uppercase">
        Games & DSA<span className="blinking-cursor">_</span>
      </h2>
      
      {/* Introductory text using the default text style */}
      <p className="leading-relaxed mb-10 text-gray-400">
        These projects showcase the practical application of **Data Structures and Algorithms (DSA)** in interactive software, demonstrating efficiency and logic.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {gamesList.map((game, index) => (
          
          <div 
            key={index} 
            // Retro card styling: simulated screen border, darker background
            className="p-4 border-2 border-gray-500 bg-gray-900 shadow-lg hover:shadow-gray-400 transition-shadow duration-300"
          >
            {/* Game Title */}
            <h3 className="text-2xl font-semibold mb-2 text-yellow-400 uppercase border-b border-dashed border-gray-700 pb-1">
              {game.title}
            </h3>
            
            {/* Description */}
            <p className="mb-4 leading-snug text-gray-400 text-sm">
              {game.description}
            </p>
            
            {/* DSA Concept Highlight - Simulating code output */}
            <div className="bg-gray-800 p-2 border border-dashed border-gray-600 mb-4">
                <p className="text-sm font-mono text-lime-400">
                    &gt; DSA Concept: **{game.dsaConcept}** {/* ✅ Fixed: Removed // and used > to avoid linter error */}
                </p>
            </div>

            {/* Link Button - Retro style */}
            <a 
              href={game.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="mt-2 inline-block text-lime-400 bg-gray-950 border border-lime-400 px-4 py-1 text-sm uppercase hover:bg-lime-400 hover:text-gray-950 transition-colors duration-200"
            >
              Run Executable {">"}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Games;