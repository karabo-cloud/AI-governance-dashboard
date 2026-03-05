"use client";

import { useState } from "react";
import { modules } from "@/data/modules";
import { CompletionState } from "@/types/module";
import { Step } from "@/types/step";
import { getOverallProgress } from "@/utils/progress";
import Navbar from "@/components/Navbar";
import ModuleCard from "@/components/ModuleCard";
import StepModal from "@/components/StepModal";

export default function DashboardPage() {
  const [completionState, setCompletionState] = useState<CompletionState>({});
  const [selectedStep, setSelectedStep] = useState<Step | null>(null);
  const [selectedModuleId, setSelectedModuleId] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const { completed, total, percentage } = getOverallProgress(
    modules,
    completionState
  );

  const handleToggleStep = (moduleId: string, stepId: string) => {
    setCompletionState((prev) => {
      const moduleState = prev[moduleId] || {};
      const stepState = moduleState[stepId];
      const isCurrentlyCompleted = stepState?.completed ?? false;

      return {
        ...prev,
        [moduleId]: {
          ...moduleState,
          [stepId]: {
            completed: !isCurrentlyCompleted,
            completedDate: isCurrentlyCompleted
              ? ""
              : new Date().toISOString().split("T")[0],
          },
        },
      };
    });
  };

  const handleOpenStep = (step: Step, moduleId?: string) => {
    setSelectedStep(step);
    setSelectedModuleId(moduleId || null);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedStep(null);
    setSelectedModuleId(null);
  };

  // Find the module for the selected step
  const activeModule = selectedModuleId
    ? modules.find((m) => m.id === selectedModuleId)
    : modules.find((m) => m.steps.some((s) => s.id === selectedStep?.id));

  const selectedStepCompletion =
    selectedStep && activeModule
      ? completionState[activeModule.id]?.[selectedStep.id]
      : undefined;

  return (
    <div className="min-h-screen bg-[#F2F2F2]">
      <Navbar
        overallPercentage={percentage}
        completedSteps={completed}
        totalSteps={total}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <p className="text-xs font-semibold text-[#E30613] uppercase tracking-widest mb-1">
                Acme Organisation
              </p>
              <h1
                className="text-3xl font-bold text-[#333333] leading-tight"
                style={{ fontFamily: "Syne, system-ui, sans-serif" }}
              >
                AI Governance Programme
              </h1>
              <p className="text-gray-500 mt-1.5 text-sm max-w-xl">
                Work through the four modules below to establish a robust AI
                governance framework for your organisation.
              </p>
            </div>

            {/* Summary stats */}
            <div className="flex gap-3 flex-wrap">
              <div className="bg-white rounded-xl px-4 py-3 shadow-card text-center min-w-[80px]">
                <div
                  className="text-2xl font-bold text-[#E30613]"
                  style={{ fontFamily: "Syne, system-ui, sans-serif" }}
                >
                  {percentage}%
                </div>
                <div className="text-xs text-gray-500 mt-0.5">Complete</div>
              </div>
              <div className="bg-white rounded-xl px-4 py-3 shadow-card text-center min-w-[80px]">
                <div
                  className="text-2xl font-bold text-[#582C83]"
                  style={{ fontFamily: "Syne, system-ui, sans-serif" }}
                >
                  {completed}
                </div>
                <div className="text-xs text-gray-500 mt-0.5">Steps Done</div>
              </div>
              <div className="bg-white rounded-xl px-4 py-3 shadow-card text-center min-w-[80px]">
                <div
                  className="text-2xl font-bold text-[#333333]"
                  style={{ fontFamily: "Syne, system-ui, sans-serif" }}
                >
                  {total - completed}
                </div>
                <div className="text-xs text-gray-500 mt-0.5">Remaining</div>
              </div>
            </div>
          </div>

          {/* Programme-level progress bar */}
          <div className="mt-5 bg-white rounded-2xl shadow-card p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-[#333333]">
                Programme Progress
              </span>
              <span className="text-sm font-bold text-[#E30613]">
                {percentage}% complete
              </span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
              <div
                className="h-3 rounded-full transition-all duration-700 ease-out"
                style={{
                  width: `${percentage}%`,
                  background:
                    "linear-gradient(90deg, #E30613 0%, #582C83 100%)",
                }}
              />
            </div>
            <div className="flex justify-between mt-2">
              <span className="text-xs text-gray-400">
                Module 1: Get AI Ready
              </span>
              <span className="text-xs text-gray-400">
                Module 4: Govern AI
              </span>
            </div>
          </div>
        </div>

        {/* Module Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {modules.map((module, index) => (
            <ModuleCard
              key={module.id}
              module={module}
              index={index}
              completionState={completionState}
              onToggleStep={handleToggleStep}
              onOpenStep={(step) => handleOpenStep(step, module.id)}
            />
          ))}
        </div>

        {/* Footer */}
        <div className="mt-10 text-center">
          <p className="text-xs text-gray-400">
            AI Governance Programme &mdash; Powered by{" "}
            <a
              href="https://www.michalsons.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#E30613] hover:underline font-medium"
            >
              Michalsons
            </a>
          </p>
        </div>
      </main>

      {/* Step Detail Modal */}
      {activeModule && (
        <StepModal
          step={selectedStep}
          isOpen={modalOpen}
          onClose={handleCloseModal}
          isCompleted={selectedStepCompletion?.completed ?? false}
          completedDate={selectedStepCompletion?.completedDate}
          onToggleComplete={(stepId) => {
            if (activeModule) {
              handleToggleStep(activeModule.id, stepId);
            }
          }}
        />
      )}
    </div>
  );
}
