"use client";

import { useEffect, useState } from "react";
import { useOnboarding } from "./OnboardingProvider";
import { Button } from "@myapp/ui/components/button";
import { Card, CardContent, CardHeader, CardTitle } from "@myapp/ui/components/card";
import { Badge } from "@myapp/ui/components/badge";
import { Progress } from "@myapp/ui/components/progress";
import { X, ChevronLeft, ChevronRight, SkipForward } from "lucide-react";
import { cn } from "@myapp/ui/lib/utils";

export function OnboardingOverlay() {
  const { isActive, currentStep, steps, nextStep, prevStep, skipOnboarding } = useOnboarding();

  const [targetElement, setTargetElement] = useState<HTMLElement | null>(null);
  const [overlayStyle, setOverlayStyle] = useState<React.CSSProperties>({});

  const currentStepData = steps[currentStep];

  // 타겟 요소 찾기 및 오버레이 위치 계산
  useEffect(() => {
    if (!isActive || !currentStepData) return;

    const element = document.querySelector(currentStepData.target) as HTMLElement;
    if (!element) {
      console.warn(`Target element not found: ${currentStepData.target}`);
      return;
    }

    setTargetElement(element);

    const rect = element.getBoundingClientRect();
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;

    // 요소를 화면 중앙으로 스크롤
    element.scrollIntoView({
      behavior: "smooth",
      block: "center",
      inline: "center",
    });

    // 하이라이트 스타일 계산
    setOverlayStyle({
      position: "absolute",
      top: rect.top + scrollTop - 8,
      left: rect.left + scrollLeft - 8,
      width: rect.width + 16,
      height: rect.height + 16,
      borderRadius: "8px",
      border: "2px solid #3b82f6",
      backgroundColor: "rgba(59, 130, 246, 0.1)",
      boxShadow: "0 0 0 9999px rgba(0, 0, 0, 0.5)",
      zIndex: 9998,
      pointerEvents: "none",
    });
  }, [isActive, currentStep, currentStepData]);

  if (!isActive || !currentStepData) return null;

  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <>
      {/* 배경 오버레이 */}
      <div className="fixed inset-0 bg-black bg-opacity-50 z-[9997]" onClick={skipOnboarding} />

      {/* 타겟 요소 하이라이트 */}
      {targetElement && <div style={overlayStyle} />}

      {/* 온보딩 카드 */}
      <div className="fixed inset-0 flex items-center justify-center z-[9999] pointer-events-none p-4">
        <Card className="w-full max-w-md pointer-events-auto">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs">
                  {currentStep + 1} / {steps.length}
                </Badge>
                <CardTitle className="text-lg">{currentStepData.title}</CardTitle>
              </div>
              <Button variant="ghost" size="sm" onClick={skipOnboarding} className="h-8 w-8 p-0">
                <X className="w-4 h-4" />
              </Button>
            </div>
            <Progress value={progress} className="h-2" />
          </CardHeader>

          <CardContent className="space-y-4">
            <p className="text-sm text-gray-600 leading-relaxed">{currentStepData.content}</p>

            <div className="flex items-center justify-between gap-2">
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={prevStep}
                  disabled={currentStep === 0}
                  className="flex items-center gap-1"
                >
                  <ChevronLeft className="w-3 h-3" />
                  이전
                </Button>
                <Button variant="outline" size="sm" onClick={skipOnboarding} className="flex items-center gap-1">
                  <SkipForward className="w-3 h-3" />
                  건너뛰기
                </Button>
              </div>

              <Button size="sm" onClick={nextStep} className="flex items-center gap-1">
                {currentStep === steps.length - 1 ? "완료" : "다음"}
                {currentStep < steps.length - 1 && <ChevronRight className="w-3 h-3" />}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
