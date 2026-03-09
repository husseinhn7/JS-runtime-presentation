import React from "react";

interface SlideLayoutProps {
  children: React.ReactNode;
}

export default function SlideLayout({ children }: SlideLayoutProps) {
  return (
    <div className="w-screen h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-secondary/5 transition-colors duration-500 overflow-hidden">
      <div className="w-full h-full flex items-center justify-center">
        <div className="relative w-full h-full flex items-center justify-center animate-fade-in">
          {children}
        </div>
      </div>
    </div>
  );
}
