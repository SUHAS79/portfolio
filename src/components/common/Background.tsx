"use client";

// Plain, static background. The animated beams and floating orbs were
// removed (WHZ Career Service feedback, Nov 2026: too flashy, and they
// rendered as a black screen on machines with animations turned off).
export const Background = () => {
  return (
    <div className="top-0 fixed -z-10 h-full w-full">
      <div className="absolute inset-0 bg-background" />
    </div>
  );
};
