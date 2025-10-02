"use client";

import { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { HotelTemplate } from "@/components/templates/HotelTemplate";
import { type HotelContentFormData } from "@/lib/form-schema";
import { X } from "lucide-react";

interface PreviewMessage {
  type: "CONTENT_UPDATE" | "TEMPLATE_CHANGE" | "HIGHLIGHT";
  payload: HotelContentFormData | { template: string } | { fieldKey: string };
}

export default function PreviewPage() {
  const searchParams = useSearchParams();
  const hotelId = searchParams.get("hotelId");
  const template = searchParams.get("template") || "signature";

  const [hotelData, setHotelData] = useState<HotelContentFormData | null>(null);
  const [currentTemplate, setCurrentTemplate] = useState<string>(template);
  const [isLoading, setIsLoading] = useState(true);
  const [highlightedField, setHighlightedField] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // 독립 모드 감지 (새 탭으로 열렸는지 확인)
  const [isStandaloneMode] = useState(() => {
    if (typeof window === "undefined") return false;
    return window === window.top || window.parent === window;
  });

  // 하이라이트 처리 함수
  const handleHighlight = useCallback((fieldKey: string) => {
    setHighlightedField(fieldKey);

    // 해당 요소 찾기 및 하이라이트
    const selector = `[data-field="${fieldKey}"]`;
    const element = document.querySelector(selector);

    if (element) {
      // 기존 하이라이트 제거
      document.querySelectorAll(".field-highlight").forEach((el) => {
        el.classList.remove("field-highlight");
      });

      // 새 하이라이트 추가
      element.classList.add("field-highlight");

      // 요소로 스크롤
      element.scrollIntoView({
        behavior: "smooth",
        block: "center",
        inline: "nearest",
      });

      // 1.2초 후 하이라이트 제거
      setTimeout(() => {
        element.classList.remove("field-highlight");
        setHighlightedField(null);
      }, 1200);
    }
  }, []);

  // postMessage 수신 핸들러
  const handleMessage = useCallback(
    (event: MessageEvent<PreviewMessage>) => {
      // 보안: origin 검증
      if (event.origin !== window.location.origin) {
        console.warn("Ignored message from unauthorized origin:", event.origin);
        return;
      }

      const { type, payload } = event.data;

      switch (type) {
        case "CONTENT_UPDATE":
          // 레거시 형식 (main) 또는 새 형식 (header, hotelInfo) 모두 허용
          if (
            payload &&
            typeof payload === "object" &&
            ("main" in payload || "header" in payload || "hotelInfo" in payload)
          ) {
            console.log("Preview page received CONTENT_UPDATE:", payload);
            setHotelData(payload as HotelContentFormData);
            setIsLoading(false);
          }
          break;
        case "TEMPLATE_CHANGE":
          if (payload && typeof payload === "object" && "template" in payload) {
            setCurrentTemplate((payload as { template: string }).template);
          }
          break;
        case "HIGHLIGHT":
          if (payload && typeof payload === "object" && "fieldKey" in payload) {
            const fieldKey = (payload as { fieldKey: string }).fieldKey;
            handleHighlight(fieldKey);
          }
          break;
        default:
          console.warn("Unknown message type:", type);
      }
    },
    [handleHighlight]
  );

  // 클릭 이벤트 핸들러
  const handleElementClick = useCallback((event: MouseEvent) => {
    const target = event.target as HTMLElement;
    const fieldElement = target.closest("[data-field]") as HTMLElement;

    if (fieldElement) {
      const fieldKey = fieldElement.getAttribute("data-field");
      if (fieldKey) {
        // 부모 창에 포커스 요청 전송
        window.parent.postMessage(
          {
            type: "REQUEST_FOCUS",
            payload: { fieldKey },
          },
          window.location.origin
        );
      }
    }
  }, []);

  // 독립 모드에서 sessionStorage로부터 데이터 로드
  useEffect(() => {
    if (isStandaloneMode && hotelId) {
      try {
        const storageKey = `preview-data-${hotelId}`;
        const savedData = sessionStorage.getItem(storageKey);

        if (savedData) {
          const parsedData = JSON.parse(savedData);
          console.log("Standalone mode: loaded data from sessionStorage", parsedData);
          setHotelData(parsedData);
          setIsLoading(false);
        } else {
          console.warn("Standalone mode: no data found in sessionStorage");
          setIsLoading(false);
        }
      } catch (error) {
        console.error("Failed to load preview data from sessionStorage:", error);
        setIsLoading(false);
      }
    }
  }, [isStandaloneMode, hotelId]);

  // 메시지 리스너 등록
  useEffect(() => {
    // 독립 모드가 아닐 때만 메시지 리스너 등록
    if (!isStandaloneMode) {
      window.addEventListener("message", handleMessage);
      document.addEventListener("click", handleElementClick);

      // 초기 로드 시 부모에게 준비 완료 신호 전송
      const notifyReady = () => {
        window.parent.postMessage({ type: "PREVIEW_READY", payload: { hotelId } }, window.location.origin);
      };

      // DOM이 완전히 로드된 후 신호 전송
      if (document.readyState === "complete") {
        notifyReady();
      } else {
        window.addEventListener("load", notifyReady);
      }

      return () => {
        window.removeEventListener("message", handleMessage);
        window.removeEventListener("load", notifyReady);
        document.removeEventListener("click", handleElementClick);
      };
    } else {
      // 독립 모드에서는 클릭 이벤트만 등록 (하이라이트 기능은 제거)
      // 실제로는 독립 모드에서는 편집 기능이 없으므로 클릭 이벤트도 불필요
      return () => {};
    }
  }, [isStandaloneMode, handleMessage, handleElementClick, hotelId]);

  // 모바일 메뉴 열릴 때 body 스크롤 방지
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  // 로딩 상태
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">프리뷰를 준비하고 있습니다...</p>
          <p className="text-sm text-gray-400 mt-2">Hotel ID: {hotelId || "N/A"}</p>
          {isStandaloneMode && <p className="text-sm text-blue-600 mt-1">(독립 모드)</p>}
        </div>
      </div>
    );
  }

  // 데이터가 없는 경우 (독립 모드에서 sessionStorage에 데이터가 없을 때)
  if (!hotelData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-md">
          <div className="text-gray-400 text-6xl mb-4">📄</div>
          <p className="text-gray-600 mb-2">프리뷰 데이터를 찾을 수 없습니다.</p>
          <p className="text-sm text-gray-400">
            {isStandaloneMode
              ? "편집기에서 '새 탭에서 열기'를 다시 시도해주세요."
              : "편집기에서 데이터를 전송 중입니다..."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* 하이라이트 스타일 */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
          .field-highlight {
            outline: 3px solid #3b82f6 !important;
            outline-offset: 2px !important;
            background-color: rgba(59, 130, 246, 0.1) !important;
            transition: all 0.3s ease-in-out !important;
            animation: highlight-pulse 1.2s ease-in-out;
          }
          
          @keyframes highlight-pulse {
            0% {
              outline-color: #3b82f6;
              background-color: rgba(59, 130, 246, 0.2);
            }
            50% {
              outline-color: #1d4ed8;
              background-color: rgba(59, 130, 246, 0.3);
            }
            100% {
              outline-color: #3b82f6;
              background-color: rgba(59, 130, 246, 0.1);
            }
          }
          
          [data-field] {
            cursor: pointer;
            transition: background-color 0.2s ease;
          }
          
          [data-field]:hover {
            background-color: rgba(59, 130, 246, 0.05);
          }
        `,
        }}
      />

      {/* 접근성을 위한 aria-live 영역 */}
      <div id="highlight-announcer" aria-live="polite" aria-atomic="true" className="sr-only">
        {highlightedField && `${highlightedField} 필드가 하이라이트되었습니다.`}
      </div>

      {/* 호텔 헤더 (Figma 디자인 - 반응형) */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="max-w-[1920px] mx-auto px-[20px] lg:px-20 xl:px-32 2xl:px-[320px] py-[10px]">
          <div className="flex items-center justify-between">
            {/* 로고 */}
            <div className="font-['Marcellus',_serif] text-[#161b23] text-[16px] lg:text-[28px] whitespace-nowrap">
              HOTEL LOGO
            </div>

            {/* 우측 영역 */}
            <div className="flex gap-[4px] lg:gap-[8px] items-center">
              {/* 데스크탑 메뉴 (lg 이상에서만 표시) */}
              <nav className="hidden md:flex gap-[8px] items-center">
                <div className="flex gap-[10px] h-[48px] items-center justify-center px-[16px] py-[2px]">
                  <span className="font-['Pretendard',_sans-serif] text-[#161b23] text-[16px] font-medium tracking-[-0.2px] leading-[24px] whitespace-nowrap">
                    호텔안내
                  </span>
                </div>
                <div className="flex gap-[10px] h-[48px] items-center justify-center px-[16px] py-[2px]">
                  <span className="font-['Pretendard',_sans-serif] text-[#161b23] text-[16px] font-medium tracking-[-0.2px] leading-[24px] whitespace-nowrap">
                    부대시설
                  </span>
                </div>
                <div className="flex gap-[10px] h-[48px] items-center justify-center px-[16px] py-[2px]">
                  <span className="font-['Pretendard',_sans-serif] text-[#161b23] text-[16px] font-medium tracking-[-0.2px] leading-[24px] whitespace-nowrap">
                    추가옵션안내
                  </span>
                </div>
                <div className="flex gap-[10px] h-[48px] items-center justify-center px-[16px] py-[2px]">
                  <span className="font-['Pretendard',_sans-serif] text-[#161b23] text-[16px] font-medium tracking-[-0.2px] leading-[24px] whitespace-nowrap">
                    FAQ
                  </span>
                </div>
                <div className="flex gap-[10px] h-[48px] items-center justify-center px-[16px] py-[2px]">
                  <span className="font-['Pretendard',_sans-serif] text-[#161b23] text-[16px] font-medium tracking-[-0.2px] leading-[24px] whitespace-nowrap">
                    고객센터
                  </span>
                </div>
              </nav>

              {/* 객실예약 버튼 */}
              <button className="bg-[#161b23] flex gap-[6px] h-[40px] lg:h-[48px] items-center justify-center px-[12px] lg:px-[20px] py-[4px] rounded-[999px] hover:bg-[#2a2f38] transition-colors">
                <div className="w-[20px] h-[20px]">
                  <svg className="w-full h-full" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M17.5 6.66667V5.83333C17.5 4.91286 17.5 4.45262 17.3183 4.09815C17.159 3.78948 16.9105 3.54097 16.6018 3.38169C16.2474 3.2 15.7871 3.2 14.8667 3.2H5.13333C4.21286 3.2 3.75262 3.2 3.39815 3.38169C3.08948 3.54097 2.84097 3.78948 2.68169 4.09815C2.5 4.45262 2.5 4.91286 2.5 5.83333V6.66667M17.5 6.66667H2.5M17.5 6.66667V14.1667C17.5 15.0871 17.5 15.5474 17.3183 15.9018C17.159 16.2105 16.9105 16.459 16.6018 16.6183C16.2474 16.8 15.7871 16.8 14.8667 16.8H5.13333C4.21286 16.8 3.75262 16.8 3.39815 16.6183C3.08948 16.459 2.84097 16.2105 2.68169 15.9018C2.5 15.5474 2.5 15.0871 2.5 14.1667V6.66667"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M6.66666 10H6.67499"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M10 10H10.0083"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <span className="font-['Pretendard',_sans-serif] text-white text-[14px] lg:text-[16px] font-medium tracking-[-0.2px] leading-[20px] lg:leading-[24px] whitespace-nowrap">
                  객실예약
                </span>
              </button>

              {/* 모바일 햄버거 메뉴 / X 버튼 (lg 미만에서만 표시) */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden flex gap-[4px] items-center justify-center w-[40px] h-[40px]"
                aria-label={isMobileMenuOpen ? "메뉴 닫기" : "메뉴 열기"}
              >
                {isMobileMenuOpen ? (
                  <X className="w-[24px] h-[24px] text-[#161b23]" />
                ) : (
                  <div className="w-[24px] h-[24px] flex flex-col justify-center gap-[4px]">
                    <div className="w-full h-[1.5px] bg-[#161b23] rounded-full" />
                    <div className="w-full h-[1.5px] bg-[#161b23] rounded-full" />
                    <div className="w-full h-[1.5px] bg-[#161b23] rounded-full" />
                  </div>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* 모바일 메뉴 오버레이 (헤더 아래에서 시작) */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed top-[60px] left-0 right-0 bottom-0 z-40 bg-white overflow-y-auto animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="flex flex-col gap-[40px] px-[20px] py-[40px]">
            {/* MENU 타이틀 */}
            <div className="font-['Marcellus',_serif] text-[#161b23] text-[28px] whitespace-nowrap">MENU</div>

            {/* 메뉴 항목들 */}
            <nav className="flex flex-col gap-[8px]">
              <button className="flex items-center h-[52px] text-left hover:bg-gray-50 transition-colors">
                <span className="font-['Pretendard',_sans-serif] text-[#161b23] text-[18px] font-medium tracking-[-0.2px] leading-[26px]">
                  호텔안내
                </span>
              </button>
              <button className="flex items-center h-[52px] text-left hover:bg-gray-50 transition-colors">
                <span className="font-['Pretendard',_sans-serif] text-[#161b23] text-[18px] font-medium tracking-[-0.2px] leading-[26px]">
                  부대시설
                </span>
              </button>
              <button className="flex items-center h-[52px] text-left hover:bg-gray-50 transition-colors">
                <span className="font-['Pretendard',_sans-serif] text-[#161b23] text-[18px] font-medium tracking-[-0.2px] leading-[26px]">
                  추가옵션안내
                </span>
              </button>
              <button className="flex items-center h-[52px] text-left hover:bg-gray-50 transition-colors">
                <span className="font-['Pretendard',_sans-serif] text-[#161b23] text-[18px] font-medium tracking-[-0.2px] leading-[26px]">
                  FAQ
                </span>
              </button>
              <button className="flex items-center h-[52px] text-left hover:bg-gray-50 transition-colors">
                <span className="font-['Pretendard',_sans-serif] text-[#161b23] text-[18px] font-medium tracking-[-0.2px] leading-[26px]">
                  고객센터
                </span>
              </button>
            </nav>
          </div>
        </div>
      )}

      {/* 호텔 템플릿 렌더링 */}
      <HotelTemplate data={hotelData} template={currentTemplate as "signature" | "modern"} />
    </div>
  );
}
