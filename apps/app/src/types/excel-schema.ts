/**
 * 엑셀 파일에서 파싱된 호텔 데이터의 타입 정의
 */

// 메인 시트 데이터 구조
export interface MainSheetData {
  title: string;
  bannerImages: string[];
  highlights: string[];
  description?: string;
  location?: string;
  checkInTime?: string;
  checkOutTime?: string;
  phoneNumber?: string;
  email?: string;
}

// 객실 시트 데이터 구조
export interface RoomData {
  roomId: string;
  name: string;
  images: string[];
  amenities: string[];
  price: number;
  capacity?: number;
  bedType?: string;
  roomSize?: number;
  description?: string;
}

// 전체 호텔 데이터 구조
export interface HotelData {
  main: MainSheetData;
  rooms: RoomData[];
}

// 파싱 에러 정보
export interface ParseError {
  sheet: string;
  row: number;
  col: string;
  code: string;
  message: string;
  severity: "error" | "warning";
}

// 파싱 결과
export interface ParseResult {
  data: HotelData | null;
  errors: ParseError[];
  success: boolean;
}

// 엑셀 시트별 원시 데이터 (파싱 전)
export interface RawSheetData {
  [key: string]: any;
}

// 에러 코드 상수
export const ERROR_CODES = {
  MISSING_REQUIRED_FIELD: "MISSING_REQUIRED_FIELD",
  INVALID_URL: "INVALID_URL",
  INVALID_NUMBER: "INVALID_NUMBER",
  INVALID_DATA_TYPE: "INVALID_DATA_TYPE",
  DUPLICATE_KEY: "DUPLICATE_KEY",
  SHEET_NOT_FOUND: "SHEET_NOT_FOUND",
  EMPTY_SHEET: "EMPTY_SHEET",
  INVALID_FORMAT: "INVALID_FORMAT",
} as const;

export type ErrorCode = (typeof ERROR_CODES)[keyof typeof ERROR_CODES];
