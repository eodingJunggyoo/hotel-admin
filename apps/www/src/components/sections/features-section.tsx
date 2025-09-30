"use client";

import { FileSpreadsheet, Eye, Palette } from "lucide-react";

export const FeaturesSection = () => {
  const features = [
    {
      icon: <FileSpreadsheet className="w-8 h-8 text-primary" />,
      title: "Excel 업로드",
      description: "기존 호텔 정보를 Excel로 간편하게 업로드하여 빠른 사이트 구축이 가능합니다."
    },
    {
      icon: <Eye className="w-8 h-8 text-primary" />,
      title: "실시간 프리뷰",
      description: "수정사항을 즉시 확인할 수 있어 오류를 사전에 방지하고 완성도를 높입니다."
    },
    {
      icon: <Palette className="w-8 h-8 text-primary" />,
      title: "고품질 템플릿",
      description: "호텔 브랜딩에 맞춘 전문적이고 세련된 디자인 템플릿을 제공합니다."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            핵심 기능
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            호텔 웹사이트 제작을 혁신하는 강력한 기능들을 만나보세요
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="text-center p-8 rounded-2xl bg-card hover:shadow-lg transition-all duration-300 border border-border"
            >
              <div className="flex justify-center mb-6">
                <div className="p-4 bg-primary/10 rounded-2xl">
                  {feature.icon}
                </div>
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-4">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
