"use client";

import { useEffect } from "react";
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
  isLoading?: boolean;
}

export function HotelContentForm({ initialData, onSave, onPreview, isLoading = false }: HotelContentFormProps) {
  const form = useForm<HotelContentFormData>({
    resolver: zodResolver(hotelContentFormSchema),
    defaultValues: getDefaultHotelContentData(),
    mode: "onChange",
  });

  const { handleSubmit, reset, formState, watch } = form;
  const { errors, isValid, isDirty } = formState;

  // 초기 데이터가 변경되면 폼 리셋
  useEffect(() => {
    if (initialData) {
      reset(initialData);
    }
  }, [initialData, reset]);

  // 폼 데이터 실시간 감시 (프리뷰용)
  const watchedData = watch();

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
    if (errors.rooms) {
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
                {errors.rooms && (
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
