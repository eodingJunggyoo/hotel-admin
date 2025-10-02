/**
 * 새로운 계층형 엑셀 구조 파서
 * Page-Section-항목-내용 구조를 파싱
 */

import * as XLSX from "xlsx";
import { ZodError } from "zod";
import {
  hotelContentSchema,
  parseNumberFromString,
  type HotelContentData,
  type HeaderData,
  type BannerData,
  type HotelInfoData,
  type GalleryItemData,
  type RoomItemData,
  type FacilityItemData,
} from "./excel-validation";
import {
  ParseError,
  ParseResult,
  ERROR_CODES,
  type ErrorCode,
  type ExcelRowData,
  type HotelContentData as HotelContentDataType,
} from "../types/excel-schema";

/**
 * 계층형 엑셀 파일을 파싱하여 호텔 콘텐츠 데이터로 변환
 */
export async function parseHierarchicalExcel(buffer: Buffer): Promise<ParseResult> {
  const errors: ParseError[] = [];

  try {
    console.log("Starting hierarchical Excel file parsing...");

    // 엑셀 파일 읽기
    const workbook = XLSX.read(buffer, { type: "buffer", cellDates: true });
    console.log("Excel workbook loaded, sheet names:", workbook.SheetNames);

    // 첫 번째 시트 사용 (또는 "호텔콘텐츠" 시트)
    const sheetName = workbook.SheetNames[0];
    if (!sheetName) {
      errors.push(createError(0, "N/A", "N/A", ERROR_CODES.EMPTY_SHEET, "엑셀 시트를 찾을 수 없습니다"));
      return { data: null, errors, success: false };
    }

    const sheet = workbook.Sheets[sheetName];

    // 시트를 JSON으로 변환
    const rawRows: ExcelRowData[] = XLSX.utils.sheet_to_json(sheet, {
      defval: "",
      raw: false, // 포맷된 문자열로 변환
    });

    if (rawRows.length === 0) {
      errors.push(createError(0, "N/A", "N/A", ERROR_CODES.EMPTY_SHEET, "엑셀 시트가 비어있습니다"));
      return { data: null, errors, success: false };
    }

    console.log(`Parsed ${rawRows.length} rows from sheet "${sheetName}"`);

    // 계층형 데이터 파싱
    const hotelContentData = parseHierarchicalData(rawRows, errors);

    // 스키마 검증
    try {
      const validatedData = hotelContentSchema.parse(hotelContentData);
      console.log("Schema validation passed");

      return {
        data: validatedData,
        errors,
        success: errors.filter((e) => e.severity === "error").length === 0,
      };
    } catch (error) {
      if (error instanceof ZodError) {
        error.errors.forEach((zodError) => {
          const path = zodError.path.join(".");
          errors.push(createError(0, "N/A", path, ERROR_CODES.INVALID_DATA_TYPE, zodError.message));
        });
      }

      return {
        data: null,
        errors,
        success: false,
      };
    }
  } catch (error) {
    console.error("Excel parsing error:", error);
    errors.push(createError(0, "N/A", "N/A", ERROR_CODES.INVALID_FORMAT, "엑셀 파일을 읽을 수 없습니다"));
    return { data: null, errors, success: false };
  }
}

/**
 * 계층형 행 데이터를 호텔 콘텐츠 데이터로 파싱
 */
function parseHierarchicalData(rows: ExcelRowData[], errors: ParseError[]): HotelContentDataType {
  // 섹션별로 데이터 그룹핑
  const sectionGroups = groupBySection(rows);

  // 섹션 키 찾기 (괄호 포함된 키를 유연하게 매칭)
  const findSectionKey = (prefix: string): string | undefined => {
    return Object.keys(sectionGroups).find((key) => key.startsWith(prefix));
  };

  const section01Key = findSectionKey("Section_01") || "";
  const section02Key = findSectionKey("Section_02") || "";
  const section03Key = findSectionKey("Section_03") || "";
  const section04Key = findSectionKey("Section_04") || "";

  // 각 섹션 파싱
  const header = parseHeaderSection(sectionGroups.header || [], errors);
  const banner = parseBannerSection(sectionGroups[section01Key] || [], errors);
  const hotelInfo = parseHotelInfoSection(sectionGroups[section02Key] || [], errors);
  const rooms = parseRoomsSection(sectionGroups[section03Key] || [], errors);
  const facilities = parseFacilitiesSection(sectionGroups[section04Key] || [], errors);

  return {
    header,
    banner,
    hotelInfo,
    rooms,
    facilities,
  };
}

/**
 * 행을 Page와 Section 기준으로 그룹핑
 */
function groupBySection(rows: ExcelRowData[]): Record<string, ExcelRowData[]> {
  const groups: Record<string, ExcelRowData[]> = {};

  let currentPage = "";
  let currentSection = "";

  rows.forEach((row, index) => {
    // Page 업데이트 (값이 있을 때만)
    if (row.Page && row.Page.trim()) {
      currentPage = row.Page.trim();
    }

    // Section 업데이트 (값이 있을 때만)
    if (row.Section && row.Section.trim()) {
      currentSection = row.Section.trim();
    }

    // 키 생성 (헤더는 특별 처리, 그 외에는 현재 Section 사용)
    const key = currentPage === "헤더" ? "header" : currentSection;

    // key가 비어있으면 건너뛰기 (Section이 설정되기 전의 행)
    if (!key) {
      return;
    }

    if (!groups[key]) {
      groups[key] = [];
    }

    // 항목이 있는 행만 추가 (내용은 비어있을 수 있음)
    if (row.항목 && row.항목.trim()) {
      groups[key].push(row);
    }
  });

  return groups;
}

/**
 * 헤더 섹션 파싱
 */
function parseHeaderSection(rows: ExcelRowData[], errors: ParseError[]): HeaderData {
  const header: HeaderData = {};

  rows.forEach((row) => {
    const field = row.항목?.trim();
    const value = row.내용?.trim();

    if (field === "로고 이미지" || field === "헤더 로고") {
      header.logoImage = value || undefined;
    }
  });

  return header;
}

/**
 * Section_01 (메인 배너) 파싱
 */
function parseBannerSection(rows: ExcelRowData[], errors: ParseError[]): BannerData {
  const banner: BannerData = {};

  rows.forEach((row) => {
    const field = row.항목?.trim();
    const value = row.내용?.trim();

    switch (field) {
      case "메인 배너 이미지":
      case "배너 이미지":
        banner.image = value || undefined;
        break;
      case "메인 배너 타이틀":
      case "배너 타이틀":
        banner.title = value || undefined;
        break;
      case "메인 배너 소개글":
      case "배너 소개글":
        banner.subtitle = value || undefined;
        break;
    }
  });

  return banner;
}

/**
 * Section_02 (호텔 소개) 파싱
 */
function parseHotelInfoSection(rows: ExcelRowData[], errors: ParseError[]): HotelInfoData {
  const hotelInfo: Partial<HotelInfoData> = {
    name: "",
    gallery: [],
  };

  // 갤러리 항목을 임시로 저장
  const galleryItems: Record<string, Partial<GalleryItemData>> = {};

  rows.forEach((row) => {
    const field = row.항목?.trim();
    const value = row.내용?.trim();

    if (!field) return;

    // 기본 필드
    switch (field) {
      case "호텔 이름":
      case "호텔명":
        hotelInfo.name = value || "";
        break;
      case "호텔 소개":
      case "소개":
        hotelInfo.description = value || undefined;
        break;
      case "호텔 위치":
      case "위치":
        hotelInfo.location = value || undefined;
        break;
      case "체크인 시간":
      case "체크인시간":
        hotelInfo.checkInTime = value || undefined;
        break;
      case "체크아웃 시간":
      case "체크아웃시간":
        hotelInfo.checkOutTime = value || undefined;
        break;
      case "전화번호":
        hotelInfo.phoneNumber = value || undefined;
        break;
      case "이메일":
        hotelInfo.email = value || undefined;
        break;
      case "대표 이미지":
        hotelInfo.mainImage = value || undefined;
        break;
    }

    // 갤러리 항목 (01_, 02_, 03_ 패턴)
    const galleryMatch = field.match(/^(\d{2})_(.+)$/);
    if (galleryMatch) {
      const [, index, subField] = galleryMatch;

      if (!galleryItems[index]) {
        galleryItems[index] = { image: undefined, title: undefined, description: undefined };
      }

      if (subField.includes("이미지") || subField === "갤러리 이미지") {
        galleryItems[index].image = value || undefined;
      } else if (subField.includes("타이틀") || subField === "갤러리 타이틀") {
        galleryItems[index].title = value || undefined;
      } else if (subField.includes("설명") || subField === "갤러리 설명") {
        galleryItems[index].description = value || undefined;
      }
    }
  });

  // 갤러리 배열 변환 (정렬된 순서로)
  const galleryArray = Object.keys(galleryItems)
    .sort()
    .map((key) => galleryItems[key] as GalleryItemData);

  return {
    name: hotelInfo.name || "",
    description: hotelInfo.description,
    location: hotelInfo.location,
    checkInTime: hotelInfo.checkInTime,
    checkOutTime: hotelInfo.checkOutTime,
    phoneNumber: hotelInfo.phoneNumber,
    email: hotelInfo.email,
    mainImage: hotelInfo.mainImage,
    gallery: galleryArray,
  };
}

/**
 * Section_03 (객실 정보) 파싱
 */
function parseRoomsSection(rows: ExcelRowData[], errors: ParseError[]): RoomItemData[] {
  const roomItems: Record<string, Partial<RoomItemData>> = {};

  rows.forEach((row) => {
    const field = row.항목?.trim();
    const value = row.내용?.trim();

    if (!field) return;

    // 객실 항목 (01_, 02_, 03_ 패턴)
    const roomMatch = field.match(/^(\d{2})_(.+)$/);
    if (roomMatch) {
      const [, index, subField] = roomMatch;

      if (!roomItems[index]) {
        roomItems[index] = { id: `ROOM_${index}` };
      }

      if (subField.includes("이미지") || subField === "객실 이미지") {
        roomItems[index].image = value || undefined;
      } else if (subField.includes("타이틀") || subField === "객실 타이틀" || subField === "객실명") {
        roomItems[index].title = value || undefined;
      } else if (subField.includes("설명") || subField === "객실 설명") {
        roomItems[index].description = value || undefined;
      } else if (subField.includes("가격") || subField === "객실 가격") {
        const price = parseNumberFromString(value || "");
        roomItems[index].price = price !== null ? price : undefined;
      } else if (subField.includes("수용인원") || subField === "수용 인원") {
        const capacity = parseNumberFromString(value || "");
        roomItems[index].capacity = capacity !== null ? capacity : undefined;
      } else if (subField.includes("침대타입") || subField === "침대 타입") {
        roomItems[index].bedType = value || undefined;
      } else if (subField.includes("객실크기") || subField === "객실 크기") {
        const roomSize = parseNumberFromString(value || "");
        roomItems[index].roomSize = roomSize !== null ? roomSize : undefined;
      }
    }
  });

  // 배열 변환 (정렬된 순서로)
  return Object.keys(roomItems)
    .sort()
    .map((key) => roomItems[key] as RoomItemData);
}

/**
 * Section_04 (편의 시설) 파싱
 */
function parseFacilitiesSection(rows: ExcelRowData[], errors: ParseError[]): FacilityItemData[] {
  const facilityItems: Record<string, Partial<FacilityItemData>> = {};

  rows.forEach((row) => {
    const field = row.항목?.trim();
    const value = row.내용?.trim();

    if (!field) return;

    // 시설 항목 (01_, 02_, 03_ 패턴)
    const facilityMatch = field.match(/^(\d{2})_(.+)$/);
    if (facilityMatch) {
      const [, index, subField] = facilityMatch;

      if (!facilityItems[index]) {
        facilityItems[index] = { id: `FACILITY_${index}` };
      }

      if (subField.includes("이미지") || subField === "시설 이미지") {
        facilityItems[index].image = value || undefined;
      } else if (subField.includes("이름") || subField === "시설 이름" || subField === "시설명") {
        facilityItems[index].name = value || undefined;
      } else if (subField.includes("설명") || subField === "시설 설명") {
        facilityItems[index].description = value || undefined;
      }
    }
  });

  // 배열 변환 (정렬된 순서로)
  return Object.keys(facilityItems)
    .sort()
    .map((key) => facilityItems[key] as FacilityItemData);
}

/**
 * 에러 객체 생성 헬퍼
 */
function createError(
  row: number,
  column: string,
  field: string,
  code: ErrorCode,
  message: string,
  severity: "error" | "warning" = "error"
): ParseError {
  return {
    row,
    column,
    field,
    code,
    message,
    severity,
  };
}
