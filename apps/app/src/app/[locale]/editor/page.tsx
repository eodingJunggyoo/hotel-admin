"use client";

import { useState } from "react";
import { ExcelUploader } from "@/components/excel-uploader";
import { HotelContentForm } from "@/components/forms/HotelContentForm";
import { AuthGuard } from "@/components/clerk/AuthGuard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@myapp/ui/components/card";
import { Button } from "@myapp/ui/components/button";
import { Badge } from "@myapp/ui/components/badge";
import { Separator } from "@myapp/ui/components/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@myapp/ui/components/tabs";
import { FileSpreadsheet, Settings, Eye, Upload, Edit } from "lucide-react";
import { type HotelContentFormData } from "@/lib/form-schema";

interface HotelData {
  main: {
    title: string;
    bannerImages: string[];
    highlights: string[];
  };
  rooms: Array<{
    roomId: string;
    name: string;
    images: string[];
    amenities: string[];
    price: number;
  }>;
}

export default function EditorPage() {
  const [uploadedData, setUploadedData] = useState<HotelData | null>(null);
  const [, setUploadError] = useState<string | null>(null);
  const [currentTab, setCurrentTab] = useState<"upload" | "edit">("upload");

  const handleUploadSuccess = (data: HotelData) => {
    console.log("Upload successful:", data);
    setUploadedData(data);
    setUploadError(null);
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
    // TODO: 프리뷰 로직 구현 (T-008에서)
  };

  return (
    <AuthGuard>
      <div className="container mx-auto py-8 px-4 max-w-7xl">
        {/* 페이지 헤더 */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">호텔 웹사이트 에디터</h1>
              <p className="text-muted-foreground">
                Excel 파일을 업로드하고 콘텐츠를 편집하여 호텔 웹사이트를 관리하세요
              </p>
            </div>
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
          </div>
        </div>

        {/* 메인 탭 */}
        <Tabs value={currentTab} onValueChange={(value) => setCurrentTab(value as "upload" | "edit")}>
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="upload" className="flex items-center gap-2">
              <Upload className="w-4 h-4" />
              Excel 업로드
            </TabsTrigger>
            <TabsTrigger value="edit" className="flex items-center gap-2" disabled={!uploadedData}>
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
                    </CardTitle>
                    <CardDescription>
                      호텔 정보가 담긴 Excel 파일을 업로드하여 웹사이트 콘텐츠를 자동으로 생성하세요.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ExcelUploader onUploadSuccess={handleUploadSuccess} onUploadError={handleUploadError} />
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
                          <strong>호텔명:</strong> {uploadedData.main?.title || "N/A"}
                        </p>
                        <p>
                          <strong>객실 수:</strong> {uploadedData.rooms?.length || 0}개
                        </p>
                        <p>
                          <strong>배너 이미지:</strong> {uploadedData.main?.bannerImages?.length || 0}개
                        </p>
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
                <Card className="border-blue-200 bg-blue-50">
                  <CardHeader>
                    <CardTitle className="text-blue-800 text-lg">💡 사용 가이드</CardTitle>
                  </CardHeader>
                  <CardContent className="text-blue-700 space-y-3">
                    <div className="space-y-2">
                      <p className="font-medium">1. Excel 파일 준비</p>
                      <p className="text-sm">호텔 정보가 담긴 .xlsx 파일을 준비하세요 (최대 10MB)</p>
                    </div>
                    <div className="space-y-2">
                      <p className="font-medium">2. 파일 업로드</p>
                      <p className="text-sm">드래그 앤 드롭 또는 클릭하여 파일을 업로드하세요</p>
                    </div>
                    <div className="space-y-2">
                      <p className="font-medium">3. 콘텐츠 편집</p>
                      <p className="text-sm">업로드 완료 후 편집 탭에서 세부 내용을 수정하세요</p>
                    </div>
                    <div className="space-y-2">
                      <p className="font-medium">4. 실시간 확인</p>
                      <p className="text-sm">편집한 내용이 실시간으로 프리뷰에 반영됩니다</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="edit" className="space-y-6">
            {uploadedData ? (
              <HotelContentForm initialData={uploadedData} onSave={handleFormSave} onPreview={handleFormPreview} />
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
    </AuthGuard>
  );
}
