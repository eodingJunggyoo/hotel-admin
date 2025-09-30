"use client";

import { useState } from "react";
import { ExcelUploader } from "@/components/excel-uploader";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@myapp/ui/components/card";
import { Button } from "@myapp/ui/components/button";
import { Badge } from "@myapp/ui/components/badge";
import { Separator } from "@myapp/ui/components/separator";
import { FileSpreadsheet, Settings, Eye } from "lucide-react";

export default function EditorPage() {
  const [uploadedData, setUploadedData] = useState<any>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleUploadSuccess = (data: any) => {
    console.log("Upload successful:", data);
    setUploadedData(data);
    setUploadError(null);
  };

  const handleUploadError = (error: string) => {
    console.error("Upload error:", error);
    setUploadError(error);
    setUploadedData(null);
  };

  return (
    <div className="container mx-auto py-8 px-4 max-w-6xl">
      {/* 페이지 헤더 */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">호텔 웹사이트 에디터</h1>
            <p className="text-muted-foreground">Excel 파일을 업로드하여 호텔 웹사이트 콘텐츠를 관리하세요</p>
          </div>
          <div className="flex gap-2">
            <Badge variant="outline" className="text-xs">
              <FileSpreadsheet className="w-3 h-3 mr-1" />
              Excel 업로드
            </Badge>
            <Badge variant="outline" className="text-xs">
              <Eye className="w-3 h-3 mr-1" />
              실시간 프리뷰
            </Badge>
          </div>
        </div>
      </div>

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
                    <strong>파일명:</strong> {uploadedData.fileName}
                  </p>
                  <p>
                    <strong>크기:</strong> {(uploadedData.fileSize / 1024 / 1024).toFixed(2)}MB
                  </p>
                  <p>
                    <strong>상태:</strong> {uploadedData.message}
                  </p>
                </div>
                <Separator className="my-4 bg-green-200" />
                <div className="flex gap-2">
                  <Button size="sm" className="bg-green-600 hover:bg-green-700">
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

        {/* 오른쪽: 프리뷰 섹션 (추후 T-008에서 구현) */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="w-5 h-5 text-primary" />
                실시간 프리뷰
              </CardTitle>
              <CardDescription>업로드된 콘텐츠가 실제 웹사이트에서 어떻게 보이는지 확인하세요.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <Eye className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p className="text-lg font-medium mb-2">프리뷰 준비 중</p>
                  <p className="text-sm">Excel 파일을 업로드하면 실시간 프리뷰가 표시됩니다</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 가이드 카드 */}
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
                <p className="font-medium">3. 실시간 확인</p>
                <p className="text-sm">업로드된 내용이 실시간으로 프리뷰에 반영됩니다</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
