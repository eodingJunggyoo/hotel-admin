"use client";

import { useEffect, forwardRef, useImperativeHandle, useRef, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form } from "@myapp/ui/components/form";
import { Button } from "@myapp/ui/components/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@myapp/ui/components/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@myapp/ui/components/tabs";
import { Badge } from "@myapp/ui/components/badge";
import { Separator } from "@myapp/ui/components/separator";
import { Save, Eye, FileText, Bed, CheckCircle, AlertCircle } from "lucide-react";
import { MainSectionForm } from "./MainSectionForm";
import { RoomsSectionForm } from "./RoomsSectionForm";
import { hotelContentFormSchema, getDefaultHotelContentData, type HotelContentFormData } from "@/lib/form-schema";

interface HotelContentFormProps {
  initialData?: HotelContentFormData;
  onSave?: (data: HotelContentFormData) => void;
  onPreview?: (data: HotelContentFormData) => void;
  onDataChange?: (data: HotelContentFormData) => void;
  isLoading?: boolean;
}

export interface HotelContentFormRef {
  focusField: (fieldName: string) => void;
}

export const HotelContentForm = forwardRef<HotelContentFormRef, HotelContentFormProps>(
  ({ initialData, onSave, onPreview, onDataChange, isLoading = false }, ref) => {
    const form = useForm({
      resolver: zodResolver(hotelContentFormSchema),
      defaultValues: getDefaultHotelContentData(),
      mode: "onChange" as const,
    });

    const { handleSubmit, reset, formState, watch, setFocus } = form;
    const { errors, isValid, isDirty } = formState;

    // ref를 통해 외부에서 호출할 수 있는 함수들 노출
    useImperativeHandle(
      ref,
      () => ({
        focusField: (fieldName: string) => {
          try {
            setFocus(fieldName as any);
          } catch (error) {
            console.warn("Failed to focus field:", fieldName, error);
            // 대체 방법: DOM에서 직접 찾기
            const element = document.querySelector(`[name="${fieldName}"]`) as HTMLElement;
            if (element) {
              element.focus();
              element.scrollIntoView({ behavior: "smooth", block: "center" });
            }
          }
        },
      }),
      [setFocus]
    );

    // 초기 데이터가 변경되면 폼 리셋
    useEffect(() => {
      if (initialData) {
        reset(initialData);
      }
    }, [initialData, reset]);

    // 폼 데이터 실시간 감시 (프리뷰용)
    const watchedData = watch();

    // 이전 데이터 참조 저장
    const prevDataRef = useRef<HotelContentFormData | null>(null);

    // 실시간 데이터 변경을 상위 컴포넌트로 전달 (개선된 버전)
    useEffect(() => {
      if (!onDataChange) return;

      // watchedData가 유효하지 않으면 스킵
      if (!watchedData || Object.keys(watchedData).length === 0) return;

      // debounce로 무한 렌더링 방지
      const timeoutId = setTimeout(() => {
        // 이전 데이터와 비교하여 실제로 변경된 경우만 전달
        const currentDataStr = JSON.stringify(watchedData);
        const prevDataStr = prevDataRef.current ? JSON.stringify(prevDataRef.current) : null;

        if (currentDataStr !== prevDataStr) {
          console.log("Processing form data change...", watchedData);
          onDataChange(watchedData);
          console.log("Form data sent to preview");
          // 참조 업데이트
          prevDataRef.current = JSON.parse(JSON.stringify(watchedData));
        } else {
          console.log("Data unchanged, skipping update");
        }
      }, 150); // 150ms debounce

      return () => clearTimeout(timeoutId);
    }, [watchedData]); // onDataChange 의존성 제거로 무한 렌더링 방지

    // 초기 데이터 즉시 전달
    useEffect(() => {
      if (initialData && onDataChange && !prevDataRef.current) {
        console.log("Sending initial data to preview:", initialData);
        onDataChange(initialData);
        // 깊은 복사로 참조 분리
        prevDataRef.current = JSON.parse(JSON.stringify(initialData));
      }
    }, [initialData, onDataChange]);

    const onSubmit = (data: HotelContentFormData) => {
      onSave?.(data);
    };

    const handlePreview = () => {
      onPreview?.(watchedData);
    };

    // 에러 개수 계산
    const getErrorCount = () => {
      let count = 0;
      if (errors.main) {
        count += Object.keys(errors.main).length;
      }
      if (errors.rooms && Array.isArray(errors.rooms)) {
        count += errors.rooms.length;
      }
      return count;
    };

    const errorCount = getErrorCount();

    return (
      <div className="space-y-6">
        {/* 폼 상태 헤더 */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-primary" />
                  호텔 콘텐츠 편집
                </CardTitle>
                <CardDescription>호텔 웹사이트에 표시될 콘텐츠를 편집하세요</CardDescription>
              </div>
              <div className="flex items-center gap-2">
                {isValid ? (
                  <Badge variant="default" className="bg-green-100 text-green-800 border-green-200">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    유효함
                  </Badge>
                ) : (
                  <Badge variant="destructive">
                    <AlertCircle className="w-3 h-3 mr-1" />
                    {errorCount}개 오류
                  </Badge>
                )}
                {isDirty && (
                  <Badge variant="outline" className="text-amber-600 border-amber-200">
                    수정됨
                  </Badge>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3">
              <Button type="button" variant="outline" onClick={handlePreview} className="flex items-center gap-2">
                <Eye className="w-4 h-4" />
                프리뷰 보기
              </Button>
              <Button
                onClick={handleSubmit(onSubmit)}
                disabled={!isValid || isLoading}
                className="flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                {isLoading ? "저장 중..." : "저장"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* 메인 폼 */}
        <Form {...form}>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <Tabs defaultValue="main" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="main" className="flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  호텔 기본 정보
                  {errors.main && (
                    <Badge variant="destructive" className="ml-1 text-xs">
                      {Object.keys(errors.main).length}
                    </Badge>
                  )}
                </TabsTrigger>
                <TabsTrigger value="rooms" className="flex items-center gap-2">
                  <Bed className="w-4 h-4" />
                  객실 정보
                  {errors.rooms && Array.isArray(errors.rooms) && (
                    <Badge variant="destructive" className="ml-1 text-xs">
                      {errors.rooms.length}
                    </Badge>
                  )}
                </TabsTrigger>
              </TabsList>

              <TabsContent value="main" className="mt-6">
                <MainSectionForm control={form.control} />
              </TabsContent>

              <TabsContent value="rooms" className="mt-6">
                <RoomsSectionForm control={form.control} />
              </TabsContent>
            </Tabs>
          </form>
        </Form>

        {/* 디버그 정보 (개발 환경에서만) */}
        {process.env.NODE_ENV === "development" && (
          <Card className="border-dashed">
            <CardHeader>
              <CardTitle className="text-sm text-muted-foreground">개발자 정보</CardTitle>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground">
              <div className="space-y-2">
                <div>유효성: {isValid ? "✅" : "❌"}</div>
                <div>수정됨: {isDirty ? "✅" : "❌"}</div>
                <div>에러 개수: {errorCount}</div>
                <div>객실 개수: {watchedData.rooms?.length || 0}</div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    );
  }
);

HotelContentForm.displayName = "HotelContentForm";
