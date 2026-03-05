"use client";

import { Step } from "@/types/step";
import { CompletionState } from "@/types/module";

interface StepChecklistProps {
  moduleId: string;
  steps: Step[];
  completionState: CompletionState;
  onToggleStep: (moduleId: string, stepId: string) => void;
  onOpenStep: (step: Step) => void;
}

export default function StepChecklist({
  moduleId,
  steps,
  completionState,
  onToggleStep,
  onOpenStep,
}: StepChecklistProps) {
  const moduleCompletion = completionState[moduleId] || {};

  return (
    <div className="divide-y divide-gray-100">
      {steps.map((step, index) => {
        const completion = moduleCompletion[step.id];
        const isCompleted = completion?.completed ?? false;

        return (
          <div
            key={step.id}
            className={`flex items-center gap-3 px-5 py-3.5 group transition-colors ${
              isCompleted ? "bg-gray-50/80" : "hover:bg-gray-50"
            }`}
          >
            {/* Step number */}
            <span className={`text-xs font-medium w-5 text-center flex-shrink-0 ${
              isCompleted ? "text-gray-300" : "text-gray-400"
            }`}>
              {index + 1}
            </span>

            {/* Checkbox */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleStep(moduleId, step.id);
              }}
              className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                isCompleted
                  ? "bg-[#E30613] border-[#E30613]"
                  : "border-gray-300 hover:border-[#E30613] bg-white"
              }`}
              aria-label={`Mark "${step.title}" as ${isCompleted ? "incomplete" : "complete"}`}
            >
              {isCompleted && (
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </button>

            {/* Step title - clickable to open modal */}
            <button
              onClick={() => onOpenStep(step)}
              className={`flex-1 text-left text-sm font-medium transition-colors ${
                isCompleted
                  ? "line-through text-gray-400"
                  : "text-[#333333] hover:text-[#E30613]"
              }`}
            >
              {step.title}
            </button>

            {/* Completion date */}
            {isCompleted && completion?.completedDate && (
              <span className="text-xs text-gray-400 flex-shrink-0 hidden sm:block">
                {new Date(completion.completedDate).toLocaleDateString("en-ZA", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </span>
            )}

            {/* Info button */}
            <button
              onClick={() => onOpenStep(step)}
              className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all ${
                isCompleted
                  ? "text-gray-300 hover:text-gray-400 hover:bg-gray-100"
                  : "text-gray-400 hover:text-[#582C83] hover:bg-purple-50 opacity-0 group-hover:opacity-100"
              }`}
              aria-label={`View details for "${step.title}"`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>
          </div>
        );
      })}
    </div>
  );
}
