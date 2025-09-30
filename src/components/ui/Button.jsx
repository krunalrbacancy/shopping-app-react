import React from "react";
import { Link } from "react-router-dom";

export const Button = ({
  as = "button",
  to,
  children,
  className = "",
  ...props
}) => {
  const Component = as === "link" ? Link : "button";
  return (
    <Component
      to={as === "link" ? to : undefined}
      className={`px-8 py-4 text-lg font-semibold transition-all rounded-xl bg-primary/70 text-white hover:bg-primary ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
};
