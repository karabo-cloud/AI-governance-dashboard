import { Step } from "./step";

export interface Module {
  id: string;
  title: string;
  description: string;
  steps: Step[];
  isExternal?: boolean;
  externalUrl?: string;
}

export interface StepCompletion {
  completed: boolean;
  completedDate: string;
}

export interface CompletionState {
  [moduleId: string]: {
    [stepId: string]: StepCompletion;
  };
}
