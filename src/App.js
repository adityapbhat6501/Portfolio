import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Games from "./components/Games"; 
import Contact from "./components/Contact";
import Terminal from "./components/Terminal";
import Footer from "./components/Footer";
import RetroBackground from "./components/RetroBackground";
import BootScreen from "./components/BootScreen";
import SystemReport from "./components/SystemReport";
import "./index.css";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  const handleBootComplete = () => {
    setIsLoading(false);
  };

  const handleReboot = () => {
    setIsLoading(true);
  };

  // Title blink
  useEffect(() => {
    const title = "Adi-Portfolio";
    const cursor = "▌"; 
    let showCursor = true;

    const interval = setInterval(() => {
      document.title = showCursor ? `${title}${cursor}` : title;
      showCursor = !showCursor;
    }, 500);

    return () => clearInterval(interval);
  }, []);

  // Animate-in observer
  useEffect(() => {
    if (!isLoading) {
      // ✅ NEW: Scroll to top when boot completes
      window.scrollTo({ top: 0, behavior: "instant" }); // ensures start from top
      
      const elements = document.querySelectorAll(".observe-animate, .animate-in");
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("animate-in");
            }
          });
        },
        { threshold: 0.15 }
      );

      elements.forEach((el) => observer.observe(el));
      return () => observer.disconnect();
    }
  }, [isLoading]); // runs every time boot completes

  return (
    <div className="App">
      {isLoading && <BootScreen onBootComplete={handleBootComplete} />}

      {!isLoading && (
        <>
          <Header />
          <main className="max-w-6xl mx-auto space-y-16 pb-16">
            <div className="observe-animate"><About /></div>
            <div className="observe-animate"><Skills /></div>
            <div className="observe-animate"><SystemReport /></div>
            <div className="observe-animate"><Projects /></div>
            <div className="observe-animate"><Games /></div>
            <div className="observe-animate"><Terminal onReboot={handleReboot} /></div>
            <div className="observe-animate"><Contact /></div>
          </main>
          <Footer />
          <RetroBackground />
          <div id="screen-overlay"></div>
        </>
      )}
    </div>
  );
}

export default App;
