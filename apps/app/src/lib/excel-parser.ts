import * as XLSX from "xlsx";
import { ZodError } from "zod";
import {
  mainSheetSchema,
  roomSchema,
  hotelDataSchema,
  validateUniqueRoomIds,
  parseArrayFromString,
  parseNumberFromString,
  type MainSheetData,
  type RoomData,
  type HotelData,
} from "./excel-validation";
import { ParseError, ParseResult, ERROR_CODES, type ErrorCode, convertLegacyToNewFormat } from "../types/excel-schema";
import { parseHierarchicalExcel } from "./excel-parser-hierarchical";

/**
 * 엑셀 파일을 파싱하여 호텔 데이터로 변환
 * - 새로운 계층형 구조 (단일 시트)
 * - 레거시 2-시트 구조 (Main + Rooms)
 */
export async function parseExcelFile(buffer: Buffer): Promise<ParseResult> {
  const errors: ParseError[] = [];

  try {
    console.log("Starting Excel file parsing...");
    // 엑셀 파일 읽기
    const workbook = XLSX.read(buffer, { type: "buffer", cellDates: true });
    console.log("Excel workbook loaded, sheet names:", workbook.SheetNames);

    // 엑셀 형식 감지
    const isLegacyFormat = workbook.SheetNames.includes("Main") && workbook.SheetNames.includes("Rooms");
    const isHierarchicalFormat = workbook.SheetNames.length > 0 && !isLegacyFormat;

    console.log(`Detected format: ${isLegacyFormat ? "Legacy (2-sheet)" : "Hierarchical (single-sheet)"}`);

    // 계층형 구조 파싱
    if (isHierarchicalFormat) {
      console.log("Using hierarchical parser...");
      return await parseHierarchicalExcel(buffer);
    }

    // 레거시 구조 파싱 (기존 로직)
    console.log("Using legacy parser...");

    // 필수 시트 존재 확인
    if (!workbook.SheetNames.includes("Main")) {
      errors.push(createError("Main", 0, "N/A", ERROR_CODES.SHEET_NOT_FOUND, "'Main' 시트를 찾을 수 없습니다"));
    }

    if (!workbook.SheetNames.includes("Rooms")) {
      errors.push(createError("Rooms", 0, "N/A", ERROR_CODES.SHEET_NOT_FOUND, "'Rooms' 시트를 찾을 수 없습니다"));
    }

    // 시트가 없으면 즉시 반환
    if (errors.length > 0) {
      return { data: null, errors, success: false };
    }

    // 시트 데이터 파싱
    const mainSheet = workbook.Sheets["Main"];
    const roomsSheet = workbook.Sheets["Rooms"];

    // Main 시트 파싱
    const mainData = parseMainSheet(mainSheet, errors);

    // Rooms 시트 파싱
    const roomsData = parseRoomsSheet(roomsSheet, errors);

    // 중복 roomId 검증
    if (roomsData.length > 0) {
      const duplicateRoomIds = validateUniqueRoomIds(roomsData);
      if (duplicateRoomIds.length > 0) {
        duplicateRoomIds.forEach((roomId) => {
          errors.push(createError("Rooms", 0, "roomId", ERROR_CODES.DUPLICATE_KEY, `중복된 객실 ID: ${roomId}`));
        });
      }
    }

    // 전체 데이터 구성
    const hotelData: HotelData = {
      main: mainData,
      rooms: roomsData,
    };

    // 최종 스키마 검증
    try {
      hotelDataSchema.parse(hotelData);
    } catch (error) {
      if (error instanceof ZodError) {
        error.errors.forEach((zodError) => {
          const path = zodError.path.join(".");
          errors.push(
            createError(
              path.startsWith("main") ? "Main" : "Rooms",
              0,
              path,
              ERROR_CODES.INVALID_DATA_TYPE,
              zodError.message
            )
          );
        });
      }
    }

    return {
      data: errors.length === 0 && hotelData ? convertLegacyToNewFormat(hotelData) : null,
      errors,
      success: errors.length === 0,
    };
  } catch (error) {
    console.error("Excel parsing error:", error);
    errors.push(createError("", 0, "", ERROR_CODES.INVALID_FORMAT, "엑셀 파일을 읽을 수 없습니다"));
    return { data: null, errors, success: false };
  }
}

/**
 * Main 시트 파싱
 */
function parseMainSheet(sheet: XLSX.WorkSheet, errors: ParseError[]): MainSheetData {
  try {
    // 시트를 JSON으로 변환 (빈 셀을 빈 문자열로 처리)
    const rawData = XLSX.utils.sheet_to_json(sheet, { defval: "" });

    if (rawData.length === 0) {
      errors.push(createError("Main", 0, "N/A", ERROR_CODES.EMPTY_SHEET, "Main 시트가 비어있습니다"));
      return getDefaultMainData();
    }

    // 첫 번째 행을 메인 데이터로 가정
    const firstRow = rawData[0] as Record<string, any>;

    const mainData: MainSheetData = {
      title: String(firstRow["호텔명"] || firstRow["title"] || "").trim(),
      bannerImages: parseArrayFromString(firstRow["배너이미지"] || firstRow["bannerImages"] || ""),
      highlights: parseArrayFromString(firstRow["하이라이트"] || firstRow["highlights"] || ""),
      description: firstRow["설명"] || firstRow["description"] || undefined,
      location: firstRow["위치"] || firstRow["location"] || undefined,
      checkInTime: firstRow["체크인시간"] || firstRow["checkInTime"] || undefined,
      checkOutTime: firstRow["체크아웃시간"] || firstRow["checkOutTime"] || undefined,
      phoneNumber: firstRow["전화번호"] || firstRow["phoneNumber"] || undefined,
      email: firstRow["이메일"] || firstRow["email"] || undefined,
    };

    // 개별 필드 검증
    try {
      mainSheetSchema.parse(mainData);
    } catch (error) {
      if (error instanceof ZodError) {
        error.errors.forEach((zodError) => {
          errors.push(
            createError("Main", 1, zodError.path[0] as string, ERROR_CODES.INVALID_DATA_TYPE, zodError.message)
          );
        });
      }
    }

    return mainData;
  } catch (error) {
    console.error("Main sheet parsing error:", error);
    errors.push(createError("Main", 0, "N/A", ERROR_CODES.INVALID_FORMAT, "Main 시트를 파싱할 수 없습니다"));
    return getDefaultMainData();
  }
}

/**
 * Rooms 시트 파싱
 */
function parseRoomsSheet(sheet: XLSX.WorkSheet, errors: ParseError[]): RoomData[] {
  try {
    // 시트를 JSON으로 변환
    const rawData = XLSX.utils.sheet_to_json(sheet, { defval: "" });

    if (rawData.length === 0) {
      errors.push(createError("Rooms", 0, "N/A", ERROR_CODES.EMPTY_SHEET, "Rooms 시트가 비어있습니다"));
      return [];
    }

    const rooms: RoomData[] = [];

    rawData.forEach((row, index) => {
      const rowData = row as Record<string, any>;
      const rowNumber = index + 2; // 엑셀 행 번호 (헤더 제외)

      try {
        const price = parseNumberFromString(rowData["가격"] || rowData["price"] || 0);
        const capacity = parseNumberFromString(rowData["수용인원"] || rowData["capacity"] || "");
        const roomSize = parseNumberFromString(rowData["객실크기"] || rowData["roomSize"] || "");

        const roomData: RoomData = {
          roomId: String(rowData["객실ID"] || rowData["roomId"] || "").trim(),
          name: String(rowData["객실명"] || rowData["name"] || "").trim(),
          images: parseArrayFromString(rowData["이미지"] || rowData["images"] || ""),
          amenities: parseArrayFromString(rowData["어메니티"] || rowData["amenities"] || ""),
          price: price !== null ? price : 0,
          capacity: capacity !== null ? capacity : undefined,
          bedType: rowData["침대타입"] || rowData["bedType"] || undefined,
          roomSize: roomSize !== null ? roomSize : undefined,
          description: rowData["설명"] || rowData["description"] || undefined,
        };

        // 개별 객실 검증
        try {
          roomSchema.parse(roomData);
          rooms.push(roomData);
        } catch (error) {
          if (error instanceof ZodError) {
            error.errors.forEach((zodError) => {
              errors.push(
                createError(
                  "Rooms",
                  rowNumber,
                  zodError.path[0] as string,
                  ERROR_CODES.INVALID_DATA_TYPE,
                  zodError.message
                )
              );
            });
          }
        }
      } catch (error) {
        console.error(`Room parsing error at row ${rowNumber}:`, error);
        errors.push(
          createError("Rooms", rowNumber, "N/A", ERROR_CODES.INVALID_FORMAT, `${rowNumber}행을 파싱할 수 없습니다`)
        );
      }
    });

    return rooms;
  } catch (error) {
    console.error("Rooms sheet parsing error:", error);
    errors.push(createError("Rooms", 0, "N/A", ERROR_CODES.INVALID_FORMAT, "Rooms 시트를 파싱할 수 없습니다"));
    return [];
  }
}

/**
 * 에러 객체 생성 헬퍼 (레거시 파서용)
 */
function createError(
  sheet: string,
  row: number,
  col: string,
  code: ErrorCode,
  message: string,
  severity: "error" | "warning" = "error"
): ParseError {
  return {
    row,
    column: sheet, // 레거시: 시트명을 column으로 사용
    field: col,
    code,
    message,
    severity,
  };
}

/**
 * 기본 Main 데이터 반환
 */
function getDefaultMainData(): MainSheetData {
  return {
    title: "",
    bannerImages: [],
    highlights: [],
  };
}
