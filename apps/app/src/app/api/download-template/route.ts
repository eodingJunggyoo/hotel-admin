/**
 * 엑셀 템플릿 다운로드 API
 * GET /api/download-template?type=sample|template
 */

import { NextRequest, NextResponse } from "next/server";
import { generateSampleExcel, generateTemplateExcel } from "@/lib/excel-template";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const type = searchParams.get("type") || "template"; // 'sample' | 'template'

    console.log(`Generating ${type} excel file...`);

    let buffer: Buffer;
    let fileName: string;

    if (type === "sample") {
      buffer = generateSampleExcel();
      fileName = `hotel-sample-${new Date().toISOString().split("T")[0]}.xlsx`;
    } else {
      buffer = generateTemplateExcel();
      fileName = `hotel-template-${new Date().toISOString().split("T")[0]}.xlsx`;
    }

    console.log(`Generated ${fileName} (${buffer.length} bytes)`);

    // 엑셀 파일 응답
    return new NextResponse(buffer as unknown as BodyInit, {
      status: 200,
      headers: {
        "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition": `attachment; filename="${fileName}"`,
        "Content-Length": buffer.length.toString(),
      },
    });
  } catch (error) {
    console.error("Template generation error:", error);
    return NextResponse.json(
      {
        error: "Failed to generate template",
        message: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
