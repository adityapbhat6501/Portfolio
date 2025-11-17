import React from "react";

const clickSound = new Audio("/sounds/click.wav");

const PlaySound = ({ children }) => {
  const handleClick = () => clickSound.play();
  return React.cloneElement(children, { onClick: handleClick });
};

export default PlaySound;
