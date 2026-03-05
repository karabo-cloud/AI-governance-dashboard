"use client";

import { useState } from "react";
import { Module } from "@/types/module";
import { Step } from "@/types/step";
import { CompletionState } from "@/types/module";
import { getModuleProgress, isModuleComplete } from "@/utils/progress";
import ProgressBar from "./ProgressBar";
import StepChecklist from "./StepChecklist";
import CertificateButton from "./CertificateButton";

interface ModuleCardProps {
  module: Module;
  index: number;
  completionState: CompletionState;
  onToggleStep: (moduleId: string, stepId: string) => void;
  onOpenStep: (step: Step) => void;
}

const MODULE_COLORS = [
  { accent: "#E30613", light: "bg-red-50", border: "border-red-100" },
  { accent: "#582C83", light: "bg-purple-50", border: "border-purple-100" },
  { accent: "#E30613", light: "bg-red-50", border: "border-red-100" },
  { accent: "#582C83", light: "bg-purple-50", border: "border-purple-100" },
];

export default function ModuleCard({
  module,
  index,
  completionState,
  onToggleStep,
  onOpenStep,
}: ModuleCardProps) {
  const [expanded, setExpanded] = useState(false);
  const color = MODULE_COLORS[index % MODULE_COLORS.length];

  const { completed, total, percentage } = getModuleProgress(
    module.id,
    module.steps,
    completionState
  );

  const moduleComplete = !module.isExternal && isModuleComplete(module.id, module.steps, completionState);

  return (
    <div
      className={`bg-white rounded-2xl shadow-card border border-gray-100 overflow-hidden transition-all duration-200 ${
        expanded ? "ring-2 ring-offset-1" : "hover:shadow-lg hover:-translate-y-0.5"
      }`}
      style={expanded ? { ringColor: color.accent } : {}}
    >
      {/* Card top accent bar */}
      <div
        className="h-1 w-full"
        style={{ backgroundColor: color.accent }}
      />

      {/* Card Header */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-start gap-3 flex-1">
            {/* Module number badge */}
            <div
              className="flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center text-white text-sm font-bold"
              style={{ backgroundColor: color.accent }}
            >
              {index + 1}
            </div>

            <div className="flex-1 min-w-0">
              <h3
                className="text-base font-bold text-[#333333] leading-tight"
                style={{ fontFamily: "Syne, system-ui, sans-serif" }}
              >
                {module.title}
              </h3>
              <p className="text-xs text-gray-500 mt-0.5 leading-relaxed line-clamp-2">
                {module.description}
              </p>
            </div>
          </div>

          {/* Completion badge */}
          {moduleComplete && (
            <div className="flex-shrink-0 flex items-center gap-1 bg-green-50 text-green-700 text-xs font-semibold px-2.5 py-1 rounded-full">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd" />
              </svg>
              Complete
            </div>
          )}

          {module.isExternal && (
            <div className="flex-shrink-0 flex items-center gap-1 bg-blue-50 text-blue-600 text-xs font-semibold px-2.5 py-1 rounded-full">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              External
            </div>
          )}
        </div>

        {/* Progress */}
        {!module.isExternal && (
          <div className="mb-4">
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-xs text-gray-500">
                {completed} of {total} steps completed
              </span>
              <span className="text-xs font-bold text-[#333333]">
                {percentage}%
              </span>
            </div>
            <ProgressBar
              percentage={percentage}
              color={index % 2 === 0 ? "red" : "purple"}
              height="sm"
            />
          </div>
        )}

        {/* Card Actions Row */}
        <div className="flex items-center justify-between gap-2">
          {moduleComplete && (
            <CertificateButton module={module} completionState={completionState} />
          )}

          {!moduleComplete && <div className="flex-1" />}

          <button
            onClick={() => setExpanded(!expanded)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
              expanded
                ? "bg-gray-100 text-gray-700"
                : "bg-[#333333] text-white hover:bg-[#E30613]"
            }`}
          >
            {expanded ? (
              <>
                <span>Collapse</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                </svg>
              </>
            ) : (
              <>
                <span>Open Module</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Expanded Content */}
      {expanded && (
        <div className="border-t border-gray-100">
          {module.isExternal ? (
            /* External Module (Module 4) */
            <div className="p-5 space-y-4">
              {/* Also show the checklist for Module 4 */}
              <div className="bg-[#F2F2F2] rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#582C83]/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-4 h-4 text-[#582C83]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#333333]">
                      This module lives on the Michalsons website.
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Visit michalsons.com to complete your AI governance journey.
                    </p>
                  </div>
                </div>
                <a
                  href={module.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0 flex items-center gap-2 px-4 py-2 bg-[#582C83] text-white text-sm font-semibold rounded-xl hover:bg-purple-800 transition-all"
                >
                  Visit Michalsons
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>

              {/* Steps for Module 4 */}
              <div className="rounded-xl overflow-hidden border border-gray-100">
                <div className="px-5 py-3 bg-gray-50 border-b border-gray-100">
                  <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Module Steps
                  </h4>
                </div>
                <StepChecklist
                  moduleId={module.id}
                  steps={module.steps}
                  completionState={completionState}
                  onToggleStep={onToggleStep}
                  onOpenStep={onOpenStep}
                />
              </div>

              {/* iframe preview */}
              <div className="rounded-xl overflow-hidden border border-gray-200">
                <div className="px-4 py-2.5 bg-gray-50 border-b border-gray-100 flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                    <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                  </div>
                  <span className="text-xs text-gray-500 font-mono">
                    michalsons.com
                  </span>
                </div>
                <iframe
                  src={module.externalUrl}
                  className="w-full h-80 bg-white"
                  title="Michalsons Website"
                  sandbox="allow-scripts allow-same-origin"
                />
              </div>
            </div>
          ) : (
            /* Regular Module Checklist */
            <div>
              <div className="px-5 py-3 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Steps
                </h4>
                <span className="text-xs text-gray-400">
                  Click a step name to view guidance
                </span>
              </div>
              <StepChecklist
                moduleId={module.id}
                steps={module.steps}
                completionState={completionState}
                onToggleStep={onToggleStep}
                onOpenStep={onOpenStep}
              />
              {moduleComplete && (
                <div className="px-5 py-4 bg-green-50 border-t border-green-100 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-green-700">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd" />
                    </svg>
                    <span className="text-sm font-semibold">
                      Module complete! Download your certificate below.
                    </span>
                  </div>
                  <CertificateButton module={module} completionState={completionState} />
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
