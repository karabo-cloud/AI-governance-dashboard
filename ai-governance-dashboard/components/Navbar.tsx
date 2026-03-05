"use client";

import ProgressBar from "./ProgressBar";

interface NavbarProps {
  overallPercentage: number;
  completedSteps: number;
  totalSteps: number;
}

export default function Navbar({
  overallPercentage,
  completedSteps,
  totalSteps,
}: NavbarProps) {
  return (
    <nav className="bg-black text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-0">
        <div className="flex items-center justify-between h-16">
          {/* Logo / Brand */}
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-[#E30613] flex-shrink-0" />
            <span
              className="text-lg font-bold tracking-wide"
              style={{ fontFamily: "Syne, system-ui, sans-serif" }}
            >
              Michalsons
            </span>
            <span className="hidden sm:block text-gray-600 text-sm ml-1">
              |
            </span>
            <span className="hidden sm:block text-gray-400 text-sm">
              AI Governance Programme
            </span>
          </div>

          {/* Progress section */}
          <div className="flex items-center gap-4">
            <div className="hidden md:flex flex-col items-end gap-1">
              <div className="flex items-center gap-2">
                <span className="text-gray-400 text-xs">Overall Progress</span>
                <span className="text-white text-sm font-bold">
                  {overallPercentage}%
                </span>
              </div>
              <div className="w-48">
                <ProgressBar percentage={overallPercentage} height="md" color="red" />
              </div>
            </div>

            {/* Mobile progress badge */}
            <div className="md:hidden flex items-center gap-1.5">
              <div className="w-20">
                <ProgressBar percentage={overallPercentage} height="md" color="red" />
              </div>
              <span className="text-white text-xs font-bold">
                {overallPercentage}%
              </span>
            </div>

            {/* Steps counter */}
            <div className="bg-white/10 rounded-lg px-3 py-1.5 text-center hidden sm:block">
              <div className="text-white text-sm font-bold leading-none">
                {completedSteps}
                <span className="text-gray-400 font-normal">/{totalSteps}</span>
              </div>
              <div className="text-gray-400 text-xs mt-0.5">steps</div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
