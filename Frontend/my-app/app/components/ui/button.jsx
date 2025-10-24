"use client";

export function Button({ children, className = "", variant = "default", ...props }) {
  let base = "px-4 py-2 rounded-lg text-white ";
  if (variant === "destructive") base += "bg-red-600 hover:bg-red-700 ";
  else base += "bg-blue-600 hover:bg-blue-700 ";
  
  return (
    <button {...props} className={`${base} ${className}`}>
      {children}
    </button>
  );
}
