"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type UserMode = "guided" | "self-service";

interface LearningContextType {
  mode: UserMode;
  completedModules: string[];
  currentStep: string;
  toggleMode: () => void;
  completeModule: (module: string) => void;
  canAccess: (module: string) => boolean;
  getModuleStatus: (module: string) => "completed" | "in_progress" | "locked";
}

const PREREQUISITES: Record<string, string[]> = {
  lab: ["academy"],
  sandbox: ["academy", "lab"],
};

const STORAGE_KEY = "capahub-learning";

interface PersistedState {
  mode: UserMode;
  completedModules: string[];
  currentStep: string;
}

const DEFAULT_STATE: PersistedState = {
  mode: "guided",
  completedModules: ["academy"],
  currentStep: "lab",
};

const LearningContext = createContext<LearningContextType | undefined>(undefined);

export function LearningProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<UserMode>(DEFAULT_STATE.mode);
  const [completedModules, setCompletedModules] = useState<string[]>(DEFAULT_STATE.completedModules);
  const [currentStep, setCurrentStep] = useState<string>(DEFAULT_STATE.currentStep);
  const [hydrated, setHydrated] = useState(false);

  // 从 localStorage 恢复状态
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed: PersistedState = JSON.parse(stored);
        setMode(parsed.mode);
        setCompletedModules(parsed.completedModules);
        setCurrentStep(parsed.currentStep);
      }
    } catch {
      // localStorage 不可用或数据损坏，使用默认值
    }
    setHydrated(true);
  }, []);

  // 同步状态到 localStorage
  useEffect(() => {
    if (!hydrated) return;
    try {
      const state: PersistedState = { mode, completedModules, currentStep };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // localStorage 不可用，静默忽略
    }
  }, [mode, completedModules, currentStep, hydrated]);

  const toggleMode = () => {
    setMode((prev) => (prev === "guided" ? "self-service" : "guided"));
  };

  const completeModule = (module: string) => {
    setCompletedModules((prev) => {
      if (prev.includes(module)) return prev;
      const next = [...prev, module];
      // 自动推进 currentStep
      const steps = ["academy", "lab", "sandbox"];
      const currentIndex = steps.indexOf(module);
      if (currentIndex >= 0 && currentIndex < steps.length - 1) {
        setCurrentStep(steps[currentIndex + 1]);
      }
      return next;
    });
  };

  const canAccess = (module: string) => {
    if (mode === "self-service") return true;
    // academy 和 resources 始终可访问
    if (module === "academy" || module === "resources") return true;
    const prereqs = PREREQUISITES[module];
    if (!prereqs) return true;
    return prereqs.every((p) => completedModules.includes(p));
  };

  const getModuleStatus = (module: string): "completed" | "in_progress" | "locked" => {
    if (completedModules.includes(module)) return "completed";
    if (canAccess(module)) return "in_progress";
    return "locked";
  };

  return (
    <LearningContext.Provider
      value={{
        mode,
        completedModules,
        currentStep,
        toggleMode,
        completeModule,
        canAccess,
        getModuleStatus,
      }}
    >
      {children}
    </LearningContext.Provider>
  );
}

export function useLearning() {
  const context = useContext(LearningContext);
  if (!context) {
    throw new Error("useLearning 必须在 LearningProvider 内部使用");
  }
  return context;
}
