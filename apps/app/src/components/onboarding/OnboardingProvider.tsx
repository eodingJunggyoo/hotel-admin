"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export interface OnboardingStep {
  id: string;
  title: string;
  content: string;
  target: string;
  placement?: "top" | "bottom" | "left" | "right";
  disableBeacon?: boolean;
}

interface OnboardingContextType {
  isActive: boolean;
  currentStep: number;
  steps: OnboardingStep[];
  startOnboarding: (steps: OnboardingStep[]) => void;
  nextStep: () => void;
  prevStep: () => void;
  skipOnboarding: () => void;
  completeOnboarding: () => void;
  isCompleted: boolean;
}

const OnboardingContext = createContext<OnboardingContextType | null>(null);

const STORAGE_KEY = "hotel-builder-onboarding";

interface OnboardingProviderProps {
  children: ReactNode;
}

export function OnboardingProvider({ children }: OnboardingProviderProps) {
  const [isActive, setIsActive] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [steps, setSteps] = useState<OnboardingStep[]>([]);
  const [isCompleted, setIsCompleted] = useState(false);

  // 로컬스토리지에서 온보딩 상태 로드
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const data = JSON.parse(saved);
        setIsCompleted(data.completed || false);
      }
    } catch (error) {
      console.error("Failed to load onboarding state:", error);
    }
  }, []);

  // 온보딩 상태를 로컬스토리지에 저장
  const saveOnboardingState = (completed: boolean) => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          completed,
          completedAt: new Date().toISOString(),
        })
      );
    } catch (error) {
      console.error("Failed to save onboarding state:", error);
    }
  };

  const startOnboarding = (newSteps: OnboardingStep[]) => {
    setSteps(newSteps);
    setCurrentStep(0);
    setIsActive(true);
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      completeOnboarding();
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const skipOnboarding = () => {
    setIsActive(false);
    setCurrentStep(0);
    setSteps([]);
    completeOnboarding();
  };

  const completeOnboarding = () => {
    setIsActive(false);
    setCurrentStep(0);
    setSteps([]);
    setIsCompleted(true);
    saveOnboardingState(true);
  };

  const value: OnboardingContextType = {
    isActive,
    currentStep,
    steps,
    startOnboarding,
    nextStep,
    prevStep,
    skipOnboarding,
    completeOnboarding,
    isCompleted,
  };

  return <OnboardingContext.Provider value={value}>{children}</OnboardingContext.Provider>;
}

export function useOnboarding() {
  const context = useContext(OnboardingContext);
  if (!context) {
    throw new Error("useOnboarding must be used within OnboardingProvider");
  }
  return context;
}
