"use client";

import { useState, useCallback } from "react";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@myapp/ui/components/button";
import { Card, CardContent } from "@myapp/ui/components/card";
import { Progress } from "@myapp/ui/components/progress";
import { Alert, AlertDescription } from "@myapp/ui/components/alert";
import { Badge } from "@myapp/ui/components/badge";
import { ScrollArea } from "@myapp/ui/components/scroll-area";
import { Upload, FileSpreadsheet, CheckCircle, XCircle, Loader2, AlertTriangle } from "lucide-react";
import { cn } from "@myapp/ui/lib/utils";
import { type HotelData, type HotelContentData, type ParseError } from "@/types/excel-schema";

interface ExcelUploaderProps {
  onUploadSuccess?: (data: HotelData | HotelContentData) => void;
  onUploadError?: (error: string) => void;
  className?: string;
}

interface UploadResponse {
  success: boolean;
  fileName: string;
  fileSize: number;
  message: string;
  data?: HotelData | HotelContentData;
  errors?: ParseError[];
  error?: string;
}

export function ExcelUploader({ onUploadSuccess, onUploadError, className }: ExcelUploaderProps) {
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const uploadMutation = useMutation({
    mutationFn: async (file: File): Promise<UploadResponse> => {
      const formData = new FormData();
      formData.append("file", file);

      // 업로드 진행률 시뮬레이션 (실제 진행률은 브라우저 제한으로 정확히 측정하기 어려움)
      setUploadProgress(10);

      const response = await fetch("/api/upload-excel", {
        method: "POST",
        body: formData,
      });

      setUploadProgress(90);

      if (!response.ok) {
        let errorMessage = "Upload failed";
        try {
          // 먼저 텍스트로 읽어서 JSON인지 확인
          const responseText = await response.text();
          try {
            const errorData = JSON.parse(responseText);
            errorMessage = errorData.error || errorData.message || errorMessage;
          } catch (jsonError) {
            // JSON이 아닌 경우 (HTML 오류 페이지 등)
            console.error("Server error response:", responseText);
            errorMessage = `Server error (${response.status}): ${response.statusText}`;
          }
        } catch (readError) {
          console.error("Failed to read error response:", readError);
          errorMessage = `Server error (${response.status}): ${response.statusText}`;
        }
        throw new Error(errorMessage);
      }

      setUploadProgress(100);

      try {
        return await response.json();
      } catch (parseError) {
        console.error("Failed to parse success response:", parseError);
        throw new Error("Invalid response format from server");
      }
    },
    onSuccess: (data) => {
      setUploadProgress(0);
      if (data.success && data.data) {
        onUploadSuccess?.(data.data);
      }
    },
    onError: (error: Error) => {
      setUploadProgress(0);
      onUploadError?.(error.message);
    },
  });

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setDragActive(false);

      if (uploadMutation.isPending) return;

      const files = Array.from(e.dataTransfer.files);
      const excelFile = files.find(
        (file) =>
          file.name.toLowerCase().endsWith(".xlsx") ||
          file.type === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      );

      if (excelFile) {
        uploadMutation.mutate(excelFile);
      } else {
        onUploadError?.("Please upload a valid .xlsx file");
      }
    },
    [uploadMutation, onUploadError]
  );

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file && !uploadMutation.isPending) {
        uploadMutation.mutate(file);
      }
      // Reset input value to allow re-uploading the same file
      e.target.value = "";
    },
    [uploadMutation]
  );

  const getStatusIcon = () => {
    if (uploadMutation.isPending) {
      return <Loader2 className="w-8 h-8 text-primary animate-spin" />;
    }
    if (uploadMutation.isSuccess) {
      return <CheckCircle className="w-8 h-8 text-green-500" />;
    }
    if (uploadMutation.isError) {
      return <XCircle className="w-8 h-8 text-red-500" />;
    }
    return <FileSpreadsheet className="w-8 h-8 text-muted-foreground" />;
  };

  const getStatusText = () => {
    if (uploadMutation.isPending) {
      return "업로드 중...";
    }
    if (uploadMutation.isSuccess) {
      return "업로드 완료!";
    }
    if (uploadMutation.isError) {
      return "업로드 실패";
    }
    return "Excel 파일을 업로드하세요";
  };

  return (
    <div className={cn("w-full", className)}>
      <Card className="relative overflow-hidden">
        <CardContent className="p-6">
          <div
            className={cn(
              "relative border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200",
              dragActive
                ? "border-primary bg-primary/5"
                : "border-muted-foreground/25 hover:border-muted-foreground/50",
              uploadMutation.isPending && "pointer-events-none opacity-75"
            )}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input
              type="file"
              accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
              onChange={handleFileSelect}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              disabled={uploadMutation.isPending}
            />

            <div className="flex flex-col items-center space-y-4">
              {getStatusIcon()}

              <div className="space-y-2">
                <h3 className="text-lg font-semibold">{getStatusText()}</h3>
                <p className="text-sm text-muted-foreground">
                  {uploadMutation.isPending
                    ? "파일을 처리하고 있습니다..."
                    : "드래그 앤 드롭하거나 클릭하여 파일을 선택하세요"}
                </p>
                <p className="text-xs text-muted-foreground">지원 형식: .xlsx (최대 10MB)</p>
              </div>

              {!uploadMutation.isPending && (
                <Button variant="outline" className="mt-4">
                  <Upload className="w-4 h-4 mr-2" />
                  파일 선택
                </Button>
              )}
            </div>
          </div>

          {/* 업로드 진행률 */}
          {uploadMutation.isPending && uploadProgress > 0 && (
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span>업로드 진행률</span>
                <span>{uploadProgress}%</span>
              </div>
              <Progress value={uploadProgress} className="w-full" />
            </div>
          )}

          {/* 성공 메시지 */}
          {uploadMutation.isSuccess && uploadMutation.data && uploadMutation.data.success && (
            <Alert className="mt-4 border-green-200 bg-green-50">
              <CheckCircle className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-800">
                <div className="space-y-2">
                  <div>
                    <strong>{uploadMutation.data.fileName}</strong> 파일이 성공적으로 파싱되었습니다.
                  </div>
                  <div className="text-sm">파일 크기: {(uploadMutation.data.fileSize / 1024 / 1024).toFixed(2)}MB</div>
                  {uploadMutation.data.data && (
                    <div className="text-sm">
                      호텔:{" "}
                      {"main" in uploadMutation.data.data
                        ? uploadMutation.data.data.main?.title
                        : "hotelInfo" in uploadMutation.data.data
                          ? uploadMutation.data.data.hotelInfo?.name
                          : "N/A"}{" "}
                      | 객실: {uploadMutation.data.data.rooms?.length || 0}개
                      {"facilities" in uploadMutation.data.data &&
                        uploadMutation.data.data.facilities &&
                        ` | 시설: ${uploadMutation.data.data.facilities.length}개`}
                    </div>
                  )}
                </div>
              </AlertDescription>
            </Alert>
          )}

          {/* 파싱 실패 메시지 (422 에러) */}
          {uploadMutation.isSuccess &&
            uploadMutation.data &&
            !uploadMutation.data.success &&
            uploadMutation.data.errors && (
              <Alert className="mt-4 border-amber-200 bg-amber-50">
                <AlertTriangle className="h-4 w-4 text-amber-600" />
                <AlertDescription className="text-amber-800">
                  <div className="space-y-3">
                    <div>
                      <strong>{uploadMutation.data.fileName}</strong> 파일에서 오류가 발견되었습니다.
                    </div>

                    <ScrollArea className="h-32 w-full rounded border bg-white p-2">
                      <div className="space-y-1">
                        {uploadMutation.data.errors.map((error, index) => (
                          <div key={index} className="flex items-center gap-2 text-xs p-1 rounded bg-amber-50">
                            <Badge
                              variant={error.severity === "error" ? "destructive" : "secondary"}
                              className="text-xs"
                            >
                              {error.severity === "error" ? "오류" : "경고"}
                            </Badge>
                            {error.row > 0 && <span className="text-muted-foreground">행 {error.row}</span>}
                            {error.field && error.field !== "N/A" && (
                              <span className="text-muted-foreground">{error.field}</span>
                            )}
                            <span className="flex-1">{error.message}</span>
                          </div>
                        ))}
                      </div>
                    </ScrollArea>

                    <div className="text-xs text-muted-foreground">엑셀 파일을 수정한 후 다시 업로드해주세요.</div>
                  </div>
                </AlertDescription>
              </Alert>
            )}

          {/* 네트워크 에러 메시지 */}
          {uploadMutation.isError && (
            <Alert className="mt-4 border-red-200 bg-red-50">
              <XCircle className="h-4 w-4 text-red-600" />
              <AlertDescription className="text-red-800">
                {uploadMutation.error?.message || "업로드 중 오류가 발생했습니다."}
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
