import { NextRequest, NextResponse } from "next/server";
import { parseExcelFile } from "../../../lib/excel-parser";

// Node.js 런타임 사용 (xlsx 파싱을 위해 필요)
export const runtime = "nodejs";

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ALLOWED_MIME_TYPES = [
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", // .xlsx
  "application/octet-stream", // 일부 브라우저에서 사용
  "", // 빈 MIME 타입도 허용 (파일 확장자로 검증)
];

export async function POST(request: NextRequest) {
  try {
    // Content-Length 헤더로 파일 크기 사전 검사
    const contentLength = request.headers.get("content-length");
    if (contentLength && parseInt(contentLength) > MAX_FILE_SIZE) {
      return NextResponse.json({ error: "File too large. Maximum size is 10MB." }, { status: 413 });
    }

    const formData = await request.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "File is required" }, { status: 400 });
    }

    // 파일 확장자 검사
    if (!file.name.toLowerCase().endsWith(".xlsx")) {
      return NextResponse.json({ error: "Unsupported file type. Only .xlsx files are allowed." }, { status: 415 });
    }

    // MIME 타입 검사 (더 유연한 검증)
    if (file.type && !ALLOWED_MIME_TYPES.includes(file.type)) {
      console.warn(`Unexpected MIME type: ${file.type} for file: ${file.name}`);
      // MIME 타입이 예상과 다르더라도 파일 확장자가 올바르면 계속 진행
      // return NextResponse.json({ error: "Invalid file format. Please upload a valid Excel file." }, { status: 415 });
    }

    // 파일 크기 재검사
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json({ error: "File too large. Maximum size is 10MB." }, { status: 413 });
    }

    // 파일을 버퍼로 변환 (메모리에서 처리, 임시 저장 없음)
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // 엑셀 파일 파싱 및 유효성 검증
    console.log(`Parsing Excel file: ${file.name}, size: ${file.size} bytes, MIME type: ${file.type}`);
    const parseResult = await parseExcelFile(buffer);

    // 파싱 결과에 따른 응답
    if (parseResult.success && parseResult.data) {
      console.log(`Excel file parsed successfully: ${file.name}`);
      return NextResponse.json({
        success: true,
        fileName: file.name,
        fileSize: file.size,
        data: parseResult.data,
        message: "Excel file parsed and validated successfully",
        errors: parseResult.errors, // 경고가 있을 수 있음
      });
    } else {
      console.warn(`Excel file parsing failed: ${file.name}`, parseResult.errors);
      return NextResponse.json(
        {
          success: false,
          fileName: file.name,
          fileSize: file.size,
          data: null,
          errors: parseResult.errors,
          message: "Excel file validation failed",
        },
        { status: 422 }
      ); // Unprocessable Entity
    }
  } catch (error) {
    console.error("Excel upload error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Internal server error",
        message: "An unexpected error occurred while processing the Excel file",
      },
      { status: 500 }
    );
  }
}
