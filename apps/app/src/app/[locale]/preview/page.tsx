"use client";

import { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { HotelTemplate } from "@/components/templates/HotelTemplate";
import { type HotelContentFormData } from "@/lib/form-schema";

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
          if (payload && typeof payload === "object" && "main" in payload) {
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

  // 메시지 리스너 등록
  useEffect(() => {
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
  }, [handleMessage, handleElementClick, hotelId]);

  // 로딩 상태
  if (isLoading || !hotelData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">프리뷰를 준비하고 있습니다...</p>
          <p className="text-sm text-gray-400 mt-2">Hotel ID: {hotelId || "N/A"}</p>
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

      {/* 프리뷰 헤더 (개발 환경에서만 표시) */}
      {process.env.NODE_ENV === "development" && (
        <div className="bg-blue-600 text-white px-4 py-2 text-sm flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span>🔍 프리뷰 모드</span>
            <span>템플릿: {currentTemplate}</span>
            <span>호텔 ID: {hotelId || "N/A"}</span>
            {highlightedField && <span>하이라이트: {highlightedField}</span>}
          </div>
          <div className="text-xs opacity-75">실시간 업데이트 활성화</div>
        </div>
      )}

      {/* 호텔 템플릿 렌더링 */}
      <HotelTemplate data={hotelData} template={currentTemplate as "signature" | "modern"} />
    </div>
  );
}
