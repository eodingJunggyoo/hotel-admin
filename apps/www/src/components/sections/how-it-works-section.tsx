"use client";

import { Upload, Search, Globe } from "lucide-react";

export const HowItWorksSection = () => {
  const steps = [
    {
      step: "1",
      icon: <Upload className="w-8 h-8 text-white" />,
      title: "엑셀 업로드",
      description: "호텔 정보가 담긴 엑셀 파일을 업로드하여 콘텐츠를 한번에 등록합니다."
    },
    {
      step: "2", 
      icon: <Search className="w-8 h-8 text-white" />,
      title: "실시간 확인",
      description: "업로드된 내용을 실시간 프리뷰로 즉시 확인하고 필요시 수정합니다."
    },
    {
      step: "3",
      icon: <Globe className="w-8 h-8 text-white" />,
      title: "사이트 배포",
      description: "완성된 호텔 웹사이트를 원하는 도메인으로 즉시 배포합니다."
    }
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            간단한 3단계로 완성
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            복잡한 개발 과정 없이 누구나 쉽게 호텔 웹사이트를 만들 수 있습니다
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connection lines for desktop */}
          <div className="hidden md:block absolute top-20 left-1/3 right-1/3 h-0.5 bg-gradient-to-r from-primary via-secondary to-accent"></div>
          
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="text-center">
                {/* Step number circle */}
                <div className="relative mx-auto mb-6">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto relative z-10">
                    {step.icon}
                  </div>
                  <div className="absolute -top-2 -left-2 w-20 h-20 bg-primary/20 rounded-full"></div>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-xs font-bold text-white bg-accent rounded-full w-6 h-6 flex items-center justify-center z-20">
                    {step.step}
                  </div>
                </div>
                
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
