import React, { useEffect } from "react";

const RetroBackground = () => {
  useEffect(() => {
    const canvas = document.getElementById("retro-bg-canvas");
    const ctx = canvas.getContext("2d");
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    const stars = Array.from({ length: 150 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2 + 1,
      speed: Math.random() * 0.5 + 0.2
    }));

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      stars.forEach(star => {
        star.y += star.speed;
        if (star.y > height) star.y = 0;
        ctx.fillStyle = "#000"; // Black pixel star
        ctx.fillRect(star.x, star.y, star.size, star.size);
      });
      requestAnimationFrame(animate);
    };

    animate();

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });
  }, []);

  return (
    <canvas
      id="retro-bg-canvas"
      className="fixed top-0 left-0 w-full h-full z-0 pointer-events-none"
    ></canvas>
  );
};

export default RetroBackground;
