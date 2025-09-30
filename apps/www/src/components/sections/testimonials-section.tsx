"use client";

import { Star, Quote } from "lucide-react";

export const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "김마케팅",
      role: "A호텔 마케팅 담당자",
      content: "덕분에 마케팅팀이 직접 프로모션 페이지를 30분 만에 만들 수 있었어요. 개발자를 기다릴 필요가 없어서 정말 편리합니다.",
      rating: 5
    },
    {
      name: "박콘텐츠",
      role: "B리조트 콘텐츠 매니저", 
      content: "실시간 프리뷰 기능이 정말 혁신적이에요. 수정사항을 바로 확인할 수 있어서 오류가 현저히 줄어들었습니다.",
      rating: 5
    },
    {
      name: "이운영",
      role: "C호텔 운영팀장",
      content: "하루 만에 호텔 웹사이트가 완성되다니! 예전에는 일주일도 걸렸는데 정말 시간과 비용을 많이 절약했어요.",
      rating: 5
    }
  ];

  const partners = [
    "A호텔", "B리조트", "C호텔", "D펜션", "E게스트하우스"
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Partner logos */}
        <div className="text-center mb-16">
          <p className="text-sm text-muted-foreground mb-8 uppercase tracking-wide">
            신뢰받는 파트너사들
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {partners.map((partner, index) => (
              <div 
                key={index}
                className="px-6 py-3 bg-muted/30 rounded-lg text-sm font-medium text-muted-foreground"
              >
                {partner}
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            고객들의 생생한 후기
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            이미 많은 호텔들이 우리 서비스로 성공적인 웹사이트를 운영하고 있습니다
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-card p-8 rounded-2xl border border-border hover:shadow-lg transition-all duration-300 relative"
            >
              <div className="absolute -top-4 left-8">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                  <Quote className="w-4 h-4 text-white" />
                </div>
              </div>
              
              <div className="mb-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-foreground leading-relaxed">
                  "{testimonial.content}"
                </p>
              </div>
              
              <div className="border-t border-border pt-6">
                <div className="font-semibold text-foreground">
                  {testimonial.name}
                </div>
                <div className="text-sm text-muted-foreground">
                  {testimonial.role}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
