import { CompletionState } from "@/types/module";
import { Module } from "@/types/module";

export function getModuleProgress(
  moduleId: string,
  steps: { id: string }[],
  completionState: CompletionState
): { completed: number; total: number; percentage: number } {
  const total = steps.length;
  const moduleCompletion = completionState[moduleId] || {};
  const completed = steps.filter(
    (step) => moduleCompletion[step.id]?.completed
  ).length;
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
  return { completed, total, percentage };
}

export function getOverallProgress(
  modules: Module[],
  completionState: CompletionState
): { completed: number; total: number; percentage: number } {
  let totalSteps = 0;
  let completedSteps = 0;

  for (const module of modules) {
    if (module.isExternal) continue;
    totalSteps += module.steps.length;
    const moduleCompletion = completionState[module.id] || {};
    completedSteps += module.steps.filter(
      (step) => moduleCompletion[step.id]?.completed
    ).length;
  }

  const percentage =
    totalSteps === 0 ? 0 : Math.round((completedSteps / totalSteps) * 100);
  return { completed: completedSteps, total: totalSteps, percentage };
}

export function isModuleComplete(
  moduleId: string,
  steps: { id: string }[],
  completionState: CompletionState
): boolean {
  if (steps.length === 0) return false;
  const moduleCompletion = completionState[moduleId] || {};
  return steps.every((step) => moduleCompletion[step.id]?.completed);
}
