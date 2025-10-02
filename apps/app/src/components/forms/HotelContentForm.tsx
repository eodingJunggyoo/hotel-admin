"use client";

import { useEffect, forwardRef, useImperativeHandle, useRef, useCallback } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form } from "@myapp/ui/components/form";
import { Button } from "@myapp/ui/components/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@myapp/ui/components/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@myapp/ui/components/tabs";
import { Badge } from "@myapp/ui/components/badge";
import { Save, Eye, FileText, ImageIcon, Building2, Bed, Building, CheckCircle, AlertCircle } from "lucide-react";
import { HeaderSectionForm } from "./HeaderSectionForm";
import { BannerSectionForm } from "./BannerSectionForm";
import { HotelInfoSectionForm } from "./HotelInfoSectionForm";
import { RoomsSectionForm } from "./RoomsSectionForm";
import { FacilitiesSectionForm } from "./FacilitiesSectionForm";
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
    const form = useForm<HotelContentFormData>({
      resolver: zodResolver(hotelContentFormSchema) as Resolver<HotelContentFormData>,
      defaultValues: (initialData || getDefaultHotelContentData()) as HotelContentFormData,
      mode: "onChange" as const,
    });

    const { handleSubmit, reset, formState, watch, setFocus } = form;
    const { errors, isValid, isDirty } = formState;

    // ref를 통해 외부에서 호출할 수 있는 함수들 노출
    const focusField = useCallback(
      (fieldName: string) => {
        try {
          setFocus(fieldName as keyof HotelContentFormData);
        } catch (error) {
          console.warn("Failed to focus field:", fieldName, error);
          const element = document.querySelector(`[name="${fieldName}"]`) as HTMLElement;
          if (element) {
            element.focus();
            element.scrollIntoView({ behavior: "smooth", block: "center" });
          }
        }
      },
      [setFocus]
    );

    useImperativeHandle(
      ref,
      () => ({
        focusField,
      }),
      [focusField]
    );

    // 초기 데이터가 변경되면 폼 리셋
    useEffect(() => {
      if (initialData) {
        reset(initialData);
      }
    }, [initialData, reset]);

    // 폼 데이터 실시간 감시 (프리뷰용)
    const watchedData = watch();
    const prevDataRef = useRef<HotelContentFormData | null>(null);

    // 실시간 데이터 변경을 상위 컴포넌트로 전달
    const handleDataChange = useCallback(
      (data: HotelContentFormData) => {
        if (onDataChange) {
          onDataChange(data);
        }
      },
      [onDataChange]
    );

    useEffect(() => {
      if (!watchedData || Object.keys(watchedData).length === 0) return;

      const timeoutId = setTimeout(() => {
        const currentDataStr = JSON.stringify(watchedData);
        const prevDataStr = prevDataRef.current ? JSON.stringify(prevDataRef.current) : null;

        if (currentDataStr !== prevDataStr) {
          handleDataChange(watchedData);
          prevDataRef.current = JSON.parse(JSON.stringify(watchedData));
        }
      }, 150);

      return () => clearTimeout(timeoutId);
    }, [watchedData, handleDataChange]);

    // 초기 데이터 즉시 전달
    useEffect(() => {
      if (initialData && !prevDataRef.current) {
        handleDataChange(initialData);
        prevDataRef.current = JSON.parse(JSON.stringify(initialData));
      }
    }, [initialData, handleDataChange]);

    const onSubmit = (data: HotelContentFormData) => {
      onSave?.(data);
    };

    const handlePreview = useCallback(() => {
      if (onPreview) {
        onPreview(watchedData);
      }
    }, [onPreview, watchedData]);

    // 에러 개수 계산
    const getErrorCount = () => {
      let count = 0;
      if (errors.header) count += Object.keys(errors.header).length;
      if (errors.banner) count += Object.keys(errors.banner).length;
      if (errors.hotelInfo) count += Object.keys(errors.hotelInfo).length;
      if (errors.rooms && Array.isArray(errors.rooms)) count += errors.rooms.length;
      if (errors.facilities && Array.isArray(errors.facilities)) count += errors.facilities.length;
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
            <Tabs defaultValue="header" className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="header" className="flex items-center gap-2">
                  <ImageIcon className="w-4 h-4" />
                  <span className="hidden sm:inline">헤더</span>
                  {errors.header && (
                    <Badge variant="destructive" className="ml-1 text-xs">
                      {Object.keys(errors.header).length}
                    </Badge>
                  )}
                </TabsTrigger>
                <TabsTrigger value="banner" className="flex items-center gap-2">
                  <ImageIcon className="w-4 h-4" />
                  <span className="hidden sm:inline">배너</span>
                  {errors.banner && (
                    <Badge variant="destructive" className="ml-1 text-xs">
                      {Object.keys(errors.banner).length}
                    </Badge>
                  )}
                </TabsTrigger>
                <TabsTrigger value="hotelInfo" className="flex items-center gap-2">
                  <Building2 className="w-4 h-4" />
                  <span className="hidden sm:inline">호텔 정보</span>
                  {errors.hotelInfo && (
                    <Badge variant="destructive" className="ml-1 text-xs">
                      {Object.keys(errors.hotelInfo).length}
                    </Badge>
                  )}
                </TabsTrigger>
                <TabsTrigger value="rooms" className="flex items-center gap-2">
                  <Bed className="w-4 h-4" />
                  <span className="hidden sm:inline">객실</span>
                  {errors.rooms && Array.isArray(errors.rooms) && (
                    <Badge variant="destructive" className="ml-1 text-xs">
                      {errors.rooms.length}
                    </Badge>
                  )}
                </TabsTrigger>
                <TabsTrigger value="facilities" className="flex items-center gap-2">
                  <Building className="w-4 h-4" />
                  <span className="hidden sm:inline">시설</span>
                  {errors.facilities && Array.isArray(errors.facilities) && (
                    <Badge variant="destructive" className="ml-1 text-xs">
                      {errors.facilities.length}
                    </Badge>
                  )}
                </TabsTrigger>
              </TabsList>

              <TabsContent value="header" className="mt-6">
                <HeaderSectionForm control={form.control} />
              </TabsContent>

              <TabsContent value="banner" className="mt-6">
                <BannerSectionForm control={form.control} />
              </TabsContent>

              <TabsContent value="hotelInfo" className="mt-6">
                <HotelInfoSectionForm control={form.control} />
              </TabsContent>

              <TabsContent value="rooms" className="mt-6">
                <RoomsSectionForm control={form.control} />
              </TabsContent>

              <TabsContent value="facilities" className="mt-6">
                <FacilitiesSectionForm control={form.control} />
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
                <div>갤러리: {watchedData.hotelInfo?.gallery?.length || 0}개</div>
                <div>객실: {watchedData.rooms?.length || 0}개</div>
                <div>시설: {watchedData.facilities?.length || 0}개</div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    );
  }
);

HotelContentForm.displayName = "HotelContentForm";
