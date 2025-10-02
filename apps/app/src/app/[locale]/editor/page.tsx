"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { ExcelUploader } from "@/components/excel-uploader";
import { HotelContentForm, type HotelContentFormRef } from "@/components/forms/HotelContentForm";
import { PreviewFrame, type PreviewFrameRef } from "@/components/preview/PreviewFrame";
import { AuthGuard } from "@/components/clerk/AuthGuard";
import { OnboardingProvider, useOnboarding } from "@/components/onboarding/OnboardingProvider";
import { OnboardingOverlay } from "@/components/onboarding/OnboardingOverlay";
import { GuideCard } from "@/components/guide/GuideCard";
import { HelpTooltip } from "@/components/guide/HelpTooltip";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@myapp/ui/components/card";
import { Button } from "@myapp/ui/components/button";
import { Badge } from "@myapp/ui/components/badge";
import { Separator } from "@myapp/ui/components/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@myapp/ui/components/tabs";
import { FileSpreadsheet, Settings, Eye, Upload, Edit, Download, Play, BookOpen } from "lucide-react";
import { type HotelContentFormData } from "@/lib/form-schema";
import { getFormFieldName } from "@/lib/field-mapping";
import { type HotelContentData, type HotelData, convertLegacyToNewFormat } from "@/types/excel-schema";

function EditorPageContent() {
  const [uploadedData, setUploadedData] = useState<HotelData | HotelContentData | null>(null);
  const [, setUploadError] = useState<string | null>(null);
  const [currentTab, setCurrentTab] = useState<"upload" | "edit">("upload");
  const [currentTemplate, setCurrentTemplate] = useState<"signature" | "modern">("signature");
  const [currentFormData, setCurrentFormData] = useState<HotelContentFormData | null>(null);
  const { startOnboarding, isCompleted } = useOnboarding();
  const previewFrameRef = useRef<PreviewFrameRef>(null);
  const formRef = useRef<HotelContentFormRef>(null);

  const handleUploadSuccess = (data: HotelData | HotelContentData) => {
    console.log("Upload successful:", data);

    // 데이터 타입 확인 (레거시 vs 새 형식)
    const isLegacyFormat = "main" in data && "rooms" in data;
    const newFormatData: HotelContentData = isLegacyFormat
      ? convertLegacyToNewFormat(data as HotelData)
      : (data as HotelContentData);

    console.log("Converted to new format:", newFormatData);
    setUploadedData(data);
    setUploadError(null);

    // 새 형식 데이터를 폼으로 전달
    setCurrentFormData(newFormatData as unknown as HotelContentFormData);

    // 업로드 성공 시 편집 탭으로 자동 전환
    setCurrentTab("edit");
  };

  const handleUploadError = (error: string) => {
    console.error("Upload error:", error);
    setUploadError(error);
    setUploadedData(null);
  };

  const handleFormSave = (data: HotelContentFormData) => {
    console.log("Form data saved:", data);
    // TODO: 실제 저장 로직 구현 (T-008에서)
  };

  const handleFormPreview = (data: HotelContentFormData) => {
    console.log("Preview data:", data);
    // 프리뷰 로직은 실시간으로 동작함 (T-008에서 구현됨)
  };

  // 실시간 폼 데이터 변경 처리 (최종 안정화된 버전)
  const handleFormDataChange = useCallback((data: HotelContentFormData) => {
    console.log("Editor received form data change:", data);
    // 무조건 업데이트 (PreviewFrame에서 debounce 처리)
    setCurrentFormData(data);
    console.log("Current form data updated");
  }, []);

  // 프리뷰에서 필드 포커스 요청 처리
  const handleFieldFocus = useCallback((fieldKey: string) => {
    console.log("Focus requested for field:", fieldKey);

    // 필드 키를 폼 필드 이름으로 변환
    const formFieldName = getFormFieldName(fieldKey);

    // 폼에서 해당 필드로 포커스 이동
    if (formRef.current?.focusField) {
      formRef.current.focusField(formFieldName);
    } else {
      // 대체 방법: DOM에서 직접 필드 찾기
      const fieldElement = document.querySelector(`[name="${formFieldName}"]`) as HTMLElement;
      if (fieldElement) {
        fieldElement.focus();
        fieldElement.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  }, []);

  // 온보딩 시작 함수
  const handleStartOnboarding = useCallback(() => {
    const steps = [
      {
        id: "sample-download",
        title: "1단계: 샘플 파일 다운로드",
        content: "먼저 샘플 Excel 파일을 다운로드하여 호텔 데이터 구조를 확인해보세요.",
        target: "#sample-download-btn",
      },
      {
        id: "file-upload",
        title: "2단계: 파일 업로드",
        content: "다운로드한 샘플 파일을 수정한 후 이 영역에 드래그하여 업로드하세요.",
        target: "#excel-uploader",
      },
      {
        id: "form-edit",
        title: "3단계: 콘텐츠 편집",
        content: "업로드 완료 후 편집 탭에서 호텔 정보를 세부적으로 수정할 수 있습니다.",
        target: "#edit-tab",
      },
    ];
    startOnboarding(steps);
  }, [startOnboarding]);

  // 첫 방문 시 온보딩 자동 시작
  useEffect(() => {
    if (!isCompleted && !uploadedData) {
      const timer = setTimeout(() => {
        handleStartOnboarding();
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [isCompleted, uploadedData, handleStartOnboarding]);

  return (
    <AuthGuard>
      <div className="container mx-auto py-8 px-4 max-w-[1920px]">
        {/* 페이지 헤더 */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <h1 className="text-3xl font-bold text-foreground">호텔 웹사이트 에디터</h1>
                <HelpTooltip
                  content="Excel 파일을 업로드하여 호텔 웹사이트를 빠르게 생성하고 실시간으로 편집할 수 있습니다."
                  variant="info"
                />
              </div>
              <p className="text-muted-foreground">
                Excel 파일을 업로드하고 콘텐츠를 편집하여 호텔 웹사이트를 관리하세요
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex gap-2">
                <Badge variant="outline" className="text-xs">
                  <FileSpreadsheet className="w-3 h-3 mr-1" />
                  Excel 업로드
                </Badge>
                <Badge variant="outline" className="text-xs">
                  <Edit className="w-3 h-3 mr-1" />
                  콘텐츠 편집
                </Badge>
                <Badge variant="outline" className="text-xs">
                  <Eye className="w-3 h-3 mr-1" />
                  실시간 프리뷰
                </Badge>
              </div>
              <Button variant="outline" size="sm" onClick={handleStartOnboarding} className="flex items-center gap-2">
                <Play className="w-4 h-4" />
                가이드 시작
              </Button>
            </div>
          </div>
        </div>

        {/* 메인 탭 */}
        <Tabs value={currentTab} onValueChange={(value) => setCurrentTab(value as "upload" | "edit")}>
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="upload" className="flex items-center gap-2">
              <Upload className="w-4 h-4" />
              Excel 업로드
            </TabsTrigger>
            <TabsTrigger value="edit" className="flex items-center gap-2" disabled={!uploadedData} id="edit-tab">
              <Edit className="w-4 h-4" />
              콘텐츠 편집
              {!uploadedData && (
                <Badge variant="secondary" className="ml-1 text-xs">
                  업로드 필요
                </Badge>
              )}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="upload" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* 왼쪽: Excel 업로드 섹션 */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileSpreadsheet className="w-5 h-5 text-primary" />
                      Excel 파일 업로드
                      <HelpTooltip
                        content="호텔 정보가 포함된 Excel 파일을 업로드하면 자동으로 웹사이트 콘텐츠가 생성됩니다. 먼저 샘플 파일을 다운로드하여 구조를 확인해보세요."
                        variant="help"
                      />
                    </CardTitle>
                    <CardDescription>
                      호텔 정보가 담긴 Excel 파일을 업로드하여 웹사이트 콘텐츠를 자동으로 생성하세요.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div id="excel-uploader">
                      <ExcelUploader onUploadSuccess={handleUploadSuccess} onUploadError={handleUploadError} />
                    </div>
                  </CardContent>
                </Card>

                {/* 업로드 상태 정보 */}
                {uploadedData && (
                  <Card className="border-green-200 bg-green-50">
                    <CardHeader>
                      <CardTitle className="text-green-800 text-lg">업로드 완료</CardTitle>
                    </CardHeader>
                    <CardContent className="text-green-700">
                      <div className="space-y-2">
                        <p>
                          <strong>호텔명:</strong>{" "}
                          {"main" in uploadedData
                            ? uploadedData.main?.title
                            : "hotelInfo" in uploadedData
                              ? uploadedData.hotelInfo?.name
                              : "N/A"}
                        </p>
                        <p>
                          <strong>객실 수:</strong> {uploadedData.rooms?.length || 0}개
                        </p>
                        {"hotelInfo" in uploadedData && uploadedData.hotelInfo?.gallery && (
                          <p>
                            <strong>갤러리:</strong> {uploadedData.hotelInfo.gallery.length}개
                          </p>
                        )}
                        {"facilities" in uploadedData && uploadedData.facilities && (
                          <p>
                            <strong>편의 시설:</strong> {uploadedData.facilities.length}개
                          </p>
                        )}
                      </div>
                      <Separator className="my-4 bg-green-200" />
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          className="bg-green-600 hover:bg-green-700"
                          onClick={() => setCurrentTab("edit")}
                        >
                          <Settings className="w-4 h-4 mr-2" />
                          콘텐츠 편집
                        </Button>
                        <Button size="sm" variant="outline" className="border-green-600 text-green-600">
                          <Eye className="w-4 h-4 mr-2" />
                          프리뷰 보기
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>

              {/* 오른쪽: 가이드 섹션 */}
              <div className="space-y-6">
                {/* 샘플 파일 다운로드 가이드 */}
                <GuideCard
                  title="시작하기"
                  description="샘플 파일을 다운로드하여 호텔 데이터 구조를 확인하세요"
                  icon={<Download className="w-5 h-5" />}
                  variant="info"
                  actions={[
                    {
                      label: "샘플 파일 다운로드",
                      href: "/api/download-template?type=sample",
                      download: true,
                      variant: "default",
                      icon: <FileSpreadsheet className="w-4 h-4" />,
                    },
                    {
                      label: "빈 템플릿 다운로드",
                      href: "/api/download-template?type=template",
                      download: true,
                      variant: "outline",
                      icon: <FileSpreadsheet className="w-4 h-4" />,
                    },
                  ]}
                />
                {/* 온보딩을 위한 숨겨진 버튼 */}
                <div className="hidden">
                  <Button id="sample-download-btn" asChild>
                    <a href="/api/download-template?type=sample" download>
                      샘플 다운로드
                    </a>
                  </Button>
                </div>

                {/* 사용 가이드 */}
                <GuideCard
                  title="사용 가이드"
                  description="단계별로 따라하며 호텔 웹사이트를 만들어보세요"
                  icon={<BookOpen className="w-5 h-5" />}
                  steps={[
                    {
                      title: "샘플 파일 다운로드",
                      description: "호텔 정보 구조를 확인하고 데이터를 준비하세요",
                      completed: false,
                    },
                    {
                      title: "Excel 파일 업로드",
                      description: "드래그 앤 드롭으로 파일을 업로드하세요",
                      completed: !!uploadedData,
                    },
                    {
                      title: "콘텐츠 편집 및 프리뷰",
                      description: "실시간으로 변경사항을 확인하며 편집하세요",
                      completed: !!uploadedData,
                    },
                  ]}
                  actions={[
                    {
                      label: "가이드 시작",
                      onClick: handleStartOnboarding,
                      variant: "outline",
                      icon: <Play className="w-4 h-4" />,
                    },
                  ]}
                />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="edit" className="space-y-6">
            {currentFormData ? (
              <div className="grid grid-cols-1 xl:grid-cols-5 gap-6 h-[calc(100vh-200px)]">
                {/* 왼쪽: 편집 폼 (2칸) */}
                <div className="xl:col-span-2 overflow-auto">
                  <HotelContentForm
                    ref={formRef}
                    initialData={currentFormData}
                    onSave={handleFormSave}
                    onPreview={handleFormPreview}
                    onDataChange={handleFormDataChange}
                  />
                </div>

                {/* 오른쪽: 실시간 프리뷰 (3칸 - 더 넓은 영역) */}
                <div className="hidden xl:block xl:col-span-3">
                  <PreviewFrame
                    ref={previewFrameRef}
                    data={currentFormData}
                    hotelId="preview-hotel"
                    template={currentTemplate}
                    onTemplateChange={setCurrentTemplate}
                    onFieldFocus={handleFieldFocus}
                  />
                </div>
              </div>
            ) : (
              <Card>
                <CardContent className="py-12">
                  <div className="text-center text-muted-foreground">
                    <Upload className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p className="text-lg font-medium mb-2">Excel 파일을 먼저 업로드하세요</p>
                    <p className="text-sm mb-4">업로드 탭에서 호텔 정보가 담긴 Excel 파일을 업로드해주세요</p>
                    <Button variant="outline" onClick={() => setCurrentTab("upload")}>
                      <Upload className="w-4 h-4 mr-2" />
                      업로드 탭으로 이동
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
      <OnboardingOverlay />
    </AuthGuard>
  );
}

export default function EditorPage() {
  return (
    <OnboardingProvider>
      <EditorPageContent />
    </OnboardingProvider>
  );
}
