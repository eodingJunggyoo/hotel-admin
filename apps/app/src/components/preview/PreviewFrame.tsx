"use client";

import { useRef, useEffect, useState, useCallback, forwardRef, useImperativeHandle } from "react";
import { useLocale } from "next-intl";
import { type HotelContentFormData } from "@/lib/form-schema";
// import { getFieldSelector, getFieldLabel, type FieldKey } from "@/lib/field-mapping";
import { Button } from "@myapp/ui/components/button";
import { Badge } from "@myapp/ui/components/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@myapp/ui/components/card";
import { Separator } from "@myapp/ui/components/separator";
import { Monitor, Smartphone, Tablet, RotateCcw, ExternalLink, Loader2, Palette } from "lucide-react";

interface PreviewFrameProps {
  data: HotelContentFormData;
  hotelId?: string;
  template?: "signature" | "modern";
  onTemplateChange?: (template: "signature" | "modern") => void;
  onFieldFocus?: (fieldKey: string) => void;
}

export interface PreviewFrameRef {
  sendHighlight: (fieldKey: string) => void;
}

type ViewportSize = "desktop" | "tablet" | "mobile";

const VIEWPORT_SIZES = {
  desktop: { width: "100%", height: "100%", icon: Monitor, label: "데스크톱" },
  tablet: { width: "768px", height: "1024px", icon: Tablet, label: "태블릿" },
  mobile: { width: "375px", height: "667px", icon: Smartphone, label: "모바일" },
};

export const PreviewFrame = forwardRef<PreviewFrameRef, PreviewFrameProps>(
  ({ data, hotelId = "preview", template = "signature", onTemplateChange, onFieldFocus }, ref) => {
    const locale = useLocale();
    const iframeRef = useRef<HTMLIFrameElement>(null);
    const [viewport, setViewport] = useState<ViewportSize>("desktop");
    const [isLoading, setIsLoading] = useState(true);
    const [isReady, setIsReady] = useState(false);
    const [lastUpdateTime, setLastUpdateTime] = useState<Date>(new Date());

    // 프리뷰 URL 생성 (현재 로케일 포함)
    const previewUrl = `/${locale}/preview?hotelId=${hotelId}&template=${template}`;

    // 프리뷰에 데이터 전송
    const sendDataToPreview = useCallback(() => {
      if (!iframeRef.current?.contentWindow || !isReady) {
        return;
      }

      try {
        iframeRef.current.contentWindow.postMessage(
          {
            type: "CONTENT_UPDATE",
            payload: data,
          },
          window.location.origin
        );
        setLastUpdateTime(new Date());
      } catch (error) {
        console.error("Failed to send data to preview:", error);
      }
    }, [data, isReady]);

    // iframe 메시지 수신 핸들러
    const handleMessage = useCallback(
      (event: MessageEvent) => {
        // 보안: origin 검증
        if (event.origin !== window.location.origin) {
          return;
        }

        const { type, payload } = event.data;

        switch (type) {
          case "PREVIEW_READY":
            setIsReady(true);
            setIsLoading(false);
            // 프리뷰가 준비되면 현재 데이터 전송
            sendDataToPreview();
            break;
          case "REQUEST_FOCUS":
            // 프리뷰에서 포커스 요청 시 부모 컴포넌트에 전달
            if (payload?.fieldKey && onFieldFocus) {
              onFieldFocus(payload.fieldKey);
            }
            break;
          default:
            break;
        }
      },
      [onFieldFocus, sendDataToPreview]
    );

    // 템플릿 변경 전송
    const sendTemplateChange = useCallback(
      (newTemplate: string) => {
        if (!iframeRef.current?.contentWindow || !isReady) {
          return;
        }

        try {
          iframeRef.current.contentWindow.postMessage(
            {
              type: "TEMPLATE_CHANGE",
              payload: { template: newTemplate },
            },
            window.location.origin
          );
        } catch (error) {
          console.error("Failed to send template change to preview:", error);
        }
      },
      [isReady]
    );

    // 하이라이트 이벤트 전송
    const sendHighlightEvent = useCallback(
      (fieldKey: string) => {
        if (!iframeRef.current?.contentWindow || !isReady) {
          return;
        }

        try {
          iframeRef.current.contentWindow.postMessage(
            {
              type: "HIGHLIGHT",
              payload: { fieldKey },
            },
            window.location.origin
          );
        } catch (error) {
          console.error("Failed to send highlight event to preview:", error);
        }
      },
      [isReady]
    );

    // ref를 통해 외부에서 호출할 수 있는 함수들 노출
    useImperativeHandle(
      ref,
      () => ({
        sendHighlight: sendHighlightEvent,
      }),
      [sendHighlightEvent]
    );

    // 메시지 리스너 등록
    useEffect(() => {
      window.addEventListener("message", handleMessage);
      return () => window.removeEventListener("message", handleMessage);
    }, [handleMessage]);

    // 데이터 변경 시 debounced 업데이트
    useEffect(() => {
      if (!isReady) {
        console.log("PreviewFrame not ready, skipping data update");
        return;
      }

      console.log("PreviewFrame received new data:", data);
      const timeoutId = setTimeout(() => {
        console.log("Sending data to preview iframe");
        sendDataToPreview();
      }, 50); // 50ms debounce (더 빠르게)

      return () => clearTimeout(timeoutId);
    }, [data, sendDataToPreview, isReady]);

    // 템플릿 변경 시 처리
    useEffect(() => {
      if (isReady) {
        sendTemplateChange(template);
      }
    }, [template, sendTemplateChange, isReady]);

    // iframe 로드 핸들러
    const handleIframeLoad = () => {
      setIsLoading(false);
      // iframe이 로드되었지만 아직 준비되지 않았을 수 있음
      // PREVIEW_READY 메시지를 기다림
    };

    // 새로고침
    const handleRefresh = () => {
      setIsLoading(true);
      setIsReady(false);
      if (iframeRef.current) {
        const currentSrc = iframeRef.current.src;
        iframeRef.current.src = "";
        setTimeout(() => {
          if (iframeRef.current) {
            iframeRef.current.src = currentSrc;
          }
        }, 10);
      }
    };

    // 새 탭에서 열기
    const handleOpenInNewTab = () => {
      // sessionStorage에 현재 데이터 저장 (새 탭에서 사용하기 위함)
      try {
        const storageKey = `preview-data-${hotelId}`;
        sessionStorage.setItem(storageKey, JSON.stringify(data));
      } catch (error) {
        console.error("Failed to save preview data to sessionStorage:", error);
      }
      window.open(previewUrl, "_blank");
    };

    // 뷰포트 크기 변경
    const handleViewportChange = (newViewport: ViewportSize) => {
      setViewport(newViewport);
    };

    // 템플릿 변경
    const handleTemplateChange = (newTemplate: "signature" | "modern") => {
      onTemplateChange?.(newTemplate);
    };

    const currentViewport = VIEWPORT_SIZES[viewport];

    return (
      <Card className="h-full flex flex-col">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">실시간 프리뷰</CardTitle>
            <div className="flex items-center gap-2">
              {/* 템플릿 선택 */}
              <div className="flex items-center gap-1 border rounded-md p-1">
                <Button
                  variant={template === "signature" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => handleTemplateChange("signature")}
                  className="h-7 px-2 text-xs"
                >
                  <Palette className="w-3 h-3 mr-1" />
                  시그니처
                </Button>
                <Button
                  variant={template === "modern" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => handleTemplateChange("modern")}
                  className="h-7 px-2 text-xs"
                >
                  <Palette className="w-3 h-3 mr-1" />
                  모던
                </Button>
              </div>

              {/* 뷰포트 선택 */}
              <div className="flex items-center gap-1 border rounded-md p-1">
                {Object.entries(VIEWPORT_SIZES).map(([key, config]) => {
                  const Icon = config.icon;
                  return (
                    <Button
                      key={key}
                      variant={viewport === key ? "default" : "ghost"}
                      size="sm"
                      onClick={() => handleViewportChange(key as ViewportSize)}
                      className="h-7 w-7 p-0"
                      title={config.label}
                    >
                      <Icon className="w-3 h-3" />
                    </Button>
                  );
                })}
              </div>

              {/* 액션 버튼 */}
              <Button variant="outline" size="sm" onClick={handleRefresh} className="h-7 w-7 p-0" title="새로고침">
                <RotateCcw className="w-3 h-3" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleOpenInNewTab}
                className="h-7 w-7 p-0"
                title="새 탭에서 열기"
              >
                <ExternalLink className="w-3 h-3" />
              </Button>
            </div>
          </div>

          {/* 상태 정보 */}
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center gap-4">
              <Badge variant={isReady ? "default" : "secondary"} className="text-xs">
                {isReady ? "연결됨" : "연결 중..."}
              </Badge>
              <span>템플릿: {template}</span>
              <span>뷰포트: {currentViewport.label}</span>
            </div>
            {isReady && <span>마지막 업데이트: {lastUpdateTime.toLocaleTimeString()}</span>}
          </div>
        </CardHeader>

        <Separator />

        <CardContent className="flex-1 p-0 relative overflow-hidden">
          {/* 로딩 오버레이 */}
          {isLoading && (
            <div className="absolute inset-0 bg-white bg-opacity-90 flex items-center justify-center z-10">
              <div className="text-center">
                <Loader2 className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-2" />
                <p className="text-sm text-gray-600">프리뷰를 로드하고 있습니다...</p>
              </div>
            </div>
          )}

          {/* 프리뷰 컨테이너 */}
          <div className="w-full h-full flex items-center justify-center bg-gray-100 p-4">
            <div
              className="bg-white shadow-lg transition-all duration-300 overflow-hidden"
              style={{
                width: viewport === "desktop" ? "100%" : currentViewport.width,
                height: viewport === "desktop" ? "100%" : currentViewport.height,
                maxWidth: "100%",
                maxHeight: "100%",
                borderRadius: viewport !== "desktop" ? "12px" : "0",
              }}
            >
              <iframe
                ref={iframeRef}
                src={previewUrl}
                className="w-full h-full border-0"
                onLoad={handleIframeLoad}
                sandbox="allow-same-origin allow-scripts allow-forms"
                title="호텔 프리뷰"
                style={{
                  borderRadius: viewport !== "desktop" ? "12px" : "0",
                }}
              />
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }
);

PreviewFrame.displayName = "PreviewFrame";
