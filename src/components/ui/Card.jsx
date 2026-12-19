import React from "react";

export function Card({
  children,
  className = "",
  hover = false,
  glow = false,
  onClick,
  ...props
}) {
  return (
    <div
      onClick={onClick}
      className={`surface-organic rounded-[24px] ${hover ? "surface-organic-hover cursor-pointer" : ""} ${
        glow ? "ring-1 ring-romantic-pink/15" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export default Card;
