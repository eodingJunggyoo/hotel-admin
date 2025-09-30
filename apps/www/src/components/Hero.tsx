"use client";

import { Button } from "@myapp/ui/components/button";
import { ArrowRight, Play } from "lucide-react";
import { moveToGetStarted } from "@/lib/moveToApp";

export const Hero = () => {
  const handleGetStartedClick = (e: React.MouseEvent) => {
    e.preventDefault();
    moveToGetStarted();
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      <div className="absolute top-20 left-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center px-4 py-2 bg-accent/10 border border-accent/20 rounded-full text-accent text-sm font-medium mb-8">
          ✨ 호텔 웹사이트 제작의 새로운 패러다임
        </div>
        
        {/* Main headline */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
          개발자 없이{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent">
            하루 만에
          </span>
          <br />
          호텔 웹사이트를 만드세요
        </h1>
        
        {/* Description */}
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed">
          Excel 업로드와 실시간 프리뷰로 누구나 쉽고 빠르게 전문적인 호텔 웹사이트를 제작할 수 있습니다. 
          복잡한 개발 과정은 이제 그만, 마케팅팀이 직접 관리하세요.
        </p>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <Button
            size="lg"
            onClick={handleGetStartedClick}
            className="px-8 py-4 text-lg font-semibold bg-primary hover:bg-primary/90 text-primary-foreground rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
          >
            무료로 시작하기
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          
          <Button
            size="lg"
            variant="outline"
            className="px-8 py-4 text-lg font-semibold border-2 border-muted-foreground/20 hover:border-primary hover:text-primary rounded-full transition-all duration-300"
          >
            <Play className="mr-2 w-5 h-5" />
            데모 보기
          </Button>
        </div>
        
        {/* Trust indicators */}
        <div className="text-sm text-muted-foreground">
          <p className="mb-2">이미 <span className="font-semibold text-foreground">100+</span>개 호텔이 사용 중</p>
          <p>⭐ 평균 제작 시간: <span className="font-semibold text-foreground">8시간</span> | 고객 만족도: <span className="font-semibold text-foreground">4.8/5</span></p>
        </div>
      </div>
      
      {/* Floating elements */}
      <div className="absolute top-1/4 left-10 w-4 h-4 bg-accent rounded-full animate-pulse"></div>
      <div className="absolute top-1/3 right-16 w-6 h-6 bg-secondary rounded-full animate-pulse delay-1000"></div>
      <div className="absolute bottom-1/4 left-1/4 w-3 h-3 bg-primary rounded-full animate-pulse delay-500"></div>
    </section>
  );
};
