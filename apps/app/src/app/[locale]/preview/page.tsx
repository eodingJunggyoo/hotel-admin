"use client";

import { useEffect, useState, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import { HotelTemplate } from "@/components/templates/HotelTemplate";
import { type HotelContentFormData } from "@/lib/form-schema";

interface PreviewMessage {
  type: "CONTENT_UPDATE" | "TEMPLATE_CHANGE";
  payload: HotelContentFormData | { template: string };
}

export default function PreviewPage() {
  const searchParams = useSearchParams();
  const hotelId = searchParams.get("hotelId");
  const template = searchParams.get("template") || "signature";

  const [hotelData, setHotelData] = useState<HotelContentFormData | null>(null);
  const [currentTemplate, setCurrentTemplate] = useState<string>(template);
  const [isLoading, setIsLoading] = useState(true);

  // postMessage 수신 핸들러
  const handleMessage = useCallback((event: MessageEvent<PreviewMessage>) => {
    // 보안: origin 검증
    if (event.origin !== window.location.origin) {
      console.warn("Ignored message from unauthorized origin:", event.origin);
      return;
    }

    const { type, payload } = event.data;

    switch (type) {
      case "CONTENT_UPDATE":
        if (payload && typeof payload === "object" && "main" in payload) {
          setHotelData(payload as HotelContentFormData);
          setIsLoading(false);
        }
        break;
      case "TEMPLATE_CHANGE":
        if (payload && typeof payload === "object" && "template" in payload) {
          setCurrentTemplate((payload as { template: string }).template);
        }
        break;
      default:
        console.warn("Unknown message type:", type);
    }
  }, []);

  // 메시지 리스너 등록
  useEffect(() => {
    window.addEventListener("message", handleMessage);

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
    };
  }, [handleMessage, hotelId]);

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
      {/* 프리뷰 헤더 (개발 환경에서만 표시) */}
      {process.env.NODE_ENV === "development" && (
        <div className="bg-blue-600 text-white px-4 py-2 text-sm flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span>🔍 프리뷰 모드</span>
            <span>템플릿: {currentTemplate}</span>
            <span>호텔 ID: {hotelId || "N/A"}</span>
          </div>
          <div className="text-xs opacity-75">실시간 업데이트 활성화</div>
        </div>
      )}

      {/* 호텔 템플릿 렌더링 */}
      <HotelTemplate data={hotelData} template={currentTemplate as "signature" | "modern"} />
    </div>
  );
}
