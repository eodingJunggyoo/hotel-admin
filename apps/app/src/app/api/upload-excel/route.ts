import { NextRequest, NextResponse } from "next/server";

// Node.js 런타임 사용 (xlsx 파싱을 위해 필요)
export const runtime = "nodejs";

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ALLOWED_MIME_TYPES = [
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", // .xlsx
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

    // MIME 타입 검사
    if (!ALLOWED_MIME_TYPES.includes(file.type)) {
      return NextResponse.json({ error: "Invalid file format. Please upload a valid Excel file." }, { status: 415 });
    }

    // 파일 크기 재검사
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json({ error: "File too large. Maximum size is 10MB." }, { status: 413 });
    }

    // 파일을 버퍼로 변환 (메모리에서 처리, 임시 저장 없음)
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // TODO: T-005에서 파싱 로직 구현 시 buffer를 파싱 단계로 전달
    console.log(`Excel file uploaded: ${file.name}, size: ${file.size} bytes`);

    return NextResponse.json({
      success: true,
      fileName: file.name,
      fileSize: file.size,
      message: "File uploaded successfully",
    });
  } catch (error) {
    console.error("Excel upload error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
