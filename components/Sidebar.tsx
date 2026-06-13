"use client";

import { Home, BookOpen, BarChart3 } from "lucide-react";

export default function Sidebar() {
  return (
    <nav className="w-20 min-h-screen bg-zinc-900 text-white flex flex-col items-center py-6 gap-8">
      <button className="flex flex-col items-center gap-1">
        <Home size={24} />
        <span className="text-xs">Home</span>
      </button>

      <button className="flex flex-col items-center gap-1">
        <BookOpen size={24} />
        <span className="text-xs">Courses</span>
      </button>

      <button className="flex flex-col items-center gap-1">
        <BarChart3 size={24} />
        <span className="text-xs">Stats</span>
      </button>
    </nav>
  );
}