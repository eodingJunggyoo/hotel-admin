import { Button } from "@myapp/ui/components/button";
import { ArrowRight, Clock, Shield, Zap } from "lucide-react";
import { moveToGetStarted } from "@/lib/moveToApp";

export const FinalCTASection = () => {
  const handleGetStartedClick = (e: React.MouseEvent) => {
    e.preventDefault();
    moveToGetStarted();
  };

  return (
    <section className="relative px-4 py-24 overflow-hidden text-white bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"></div>
      
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <div className="mb-12">
          <h2 className="mb-6 text-4xl font-bold !leading-[1.4] tracking-tight md:text-5xl">
            지금 시작하여 호텔 웹사이트 제작을
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent"> 혁신</span>하세요
          </h2>
          <p className="max-w-2xl mx-auto text-lg font-light leading-relaxed opacity-90">
            더 이상 복잡한 개발 과정을 기다릴 필요 없습니다. 오늘 시작해서 내일 호텔 웹사이트를 오픈하세요.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid gap-8 mb-12 md:grid-cols-3">
          <div className="flex flex-col items-center space-y-4">
            <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-2xl shadow-lg">
              <Zap className="w-8 h-8 text-white" strokeWidth={1.5} />
            </div>
            <h3 className="text-xl font-semibold">
              즉시 시작 가능
            </h3>
            <p className="text-sm font-light text-center opacity-80 leading-relaxed">
              회원가입 후 바로 호텔 웹사이트 제작을 시작할 수 있습니다. 복잡한 설정은 필요 없어요.
            </p>
          </div>
          <div className="flex flex-col items-center space-y-4">
            <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-secondary to-secondary/80 rounded-2xl shadow-lg">
              <Clock className="w-8 h-8 text-white" strokeWidth={1.5} />
            </div>
            <h3 className="text-xl font-semibold">
              8시간 내 완성
            </h3>
            <p className="text-sm font-light text-center opacity-80 leading-relaxed">
              평균 8시간 내에 전문적인 호텔 웹사이트가 완성됩니다. 기존 대비 80% 시간 단축!
            </p>
          </div>
          <div className="flex flex-col items-center space-y-4">
            <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-accent to-accent/80 rounded-2xl shadow-lg">
              <Shield className="w-8 h-8 text-white" strokeWidth={1.5} />
            </div>
            <h3 className="text-xl font-semibold">
              무료 체험
            </h3>
            <p className="text-sm font-light text-center opacity-80 leading-relaxed">
              14일 무료 체험으로 모든 기능을 제한 없이 사용해보세요. 만족하지 않으면 언제든 취소 가능합니다.
            </p>
          </div>
        </div>

        {/* CTA Button */}
        <div className="mb-8">
          <Button
            size="lg"
            className="px-12 py-4 text-lg font-semibold bg-gradient-to-r from-primary via-secondary to-accent hover:from-primary/90 hover:via-secondary/90 hover:to-accent/90 text-white transition-all duration-300 rounded-full shadow-xl hover:shadow-2xl transform hover:scale-105"
            onClick={(e) => {
              handleGetStartedClick(e);
            }}
          >
            무료로 시작하기
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
        
        <p className="text-sm opacity-70">
          신용카드 등록 없이 바로 시작 • 언제든 취소 가능 • 24/7 고객 지원
        </p>
      </div>
    </section>
  );
};
