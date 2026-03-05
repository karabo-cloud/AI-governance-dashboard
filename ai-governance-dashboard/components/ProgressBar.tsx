"use client";

interface ProgressBarProps {
  percentage: number;
  showLabel?: boolean;
  height?: "sm" | "md" | "lg";
  color?: "red" | "purple";
}

export default function ProgressBar({
  percentage,
  showLabel = false,
  height = "md",
  color = "red",
}: ProgressBarProps) {
  const heightClass = {
    sm: "h-1",
    md: "h-1.5",
    lg: "h-2",
  }[height];

  const trackColor = "bg-gray-200";
  const fillColor = color === "red" ? "bg-[#E30613]" : "bg-[#582C83]";

  return (
    <div className="w-full">
      {showLabel && (
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-xs text-gray-500 font-medium">Progress</span>
          <span className="text-xs font-semibold text-[#333333]">
            {percentage}%
          </span>
        </div>
      )}
      <div className={`w-full ${trackColor} rounded-full overflow-hidden ${heightClass}`}>
        <div
          className={`${fillColor} ${heightClass} rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
