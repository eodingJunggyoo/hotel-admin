/**
 * 엑셀 파일에서 파싱된 호텔 데이터의 타입 정의
 * 새로운 계층형 구조 (Page-Section-항목-내용)
 */

// ============================================
// 헤더 데이터
// ============================================
export interface HeaderData {
  logoImage?: string;
}

// ============================================
// Section_01: 메인 배너
// ============================================
export interface BannerData {
  image?: string;
  title?: string;
  subtitle?: string;
}

// ============================================
// Section_02: 호텔 소개
// ============================================
export interface GalleryItemData {
  image?: string;
  title?: string;
  description?: string;
}

export interface HotelInfoData {
  name: string; // 필수
  description?: string;
  location?: string;
  checkInTime?: string;
  checkOutTime?: string;
  phoneNumber?: string;
  email?: string;
  mainImage?: string;
  gallery: GalleryItemData[]; // 동적 배열 (01_, 02_, ...)
}

// ============================================
// Section_03: 객실 정보
// ============================================
export interface RoomItemData {
  id?: string; // 내부 식별용 (자동 생성 가능)
  image?: string;
  title?: string;
  description?: string;
  price?: number;
  capacity?: number;
  bedType?: string;
  roomSize?: number;
}

// ============================================
// Section_04: 편의 시설
// ============================================
export interface FacilityItemData {
  id?: string; // 내부 식별용 (자동 생성 가능)
  image?: string;
  name?: string;
  description?: string;
}

// ============================================
// 전체 호텔 콘텐츠 데이터
// ============================================
export interface HotelContentData {
  header: HeaderData;
  banner: BannerData;
  hotelInfo: HotelInfoData;
  rooms: RoomItemData[]; // 동적 배열
  facilities: FacilityItemData[]; // 동적 배열
}

// ============================================
// 파싱 에러 정보
// ============================================
export interface ParseError {
  row: number; // 엑셀 행 번호
  column: string; // 컬럼명 (Page, Section, 항목, 내용)
  field: string; // 실제 필드명 (예: "01_객실 이미지")
  code: string; // 에러 코드
  message: string; // 에러 메시지
  severity: "error" | "warning";
}

// ============================================
// 파싱 결과
// ============================================
export interface ParseResult {
  data: HotelContentData | null;
  errors: ParseError[];
  success: boolean;
}

// ============================================
// 엑셀 원시 행 데이터 (파싱 전)
// ============================================
export interface ExcelRowData {
  Page?: string;
  Section?: string;
  항목?: string; // "필요사항" → "항목"으로 변경
  내용?: string;
}

// ============================================
// 에러 코드 상수
// ============================================
export const ERROR_CODES = {
  MISSING_REQUIRED_FIELD: "MISSING_REQUIRED_FIELD",
  INVALID_URL: "INVALID_URL",
  INVALID_NUMBER: "INVALID_NUMBER",
  INVALID_DATA_TYPE: "INVALID_DATA_TYPE",
  INVALID_TIME_FORMAT: "INVALID_TIME_FORMAT",
  INVALID_EMAIL: "INVALID_EMAIL",
  INVALID_PHONE: "INVALID_PHONE",
  DUPLICATE_KEY: "DUPLICATE_KEY",
  SHEET_NOT_FOUND: "SHEET_NOT_FOUND",
  EMPTY_SHEET: "EMPTY_SHEET",
  INVALID_FORMAT: "INVALID_FORMAT",
  INVALID_STRUCTURE: "INVALID_STRUCTURE",
} as const;

export type ErrorCode = (typeof ERROR_CODES)[keyof typeof ERROR_CODES];

// ============================================
// 레거시 호환 (기존 코드와의 호환성 유지)
// ============================================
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

export interface HotelData {
  main: MainSheetData;
  rooms: RoomData[];
}

// 레거시 데이터를 새로운 구조로 변환하는 헬퍼 함수
export function convertLegacyToNewFormat(legacyData: HotelData): HotelContentData {
  return {
    header: {
      logoImage: undefined,
    },
    banner: {
      image: legacyData.main.bannerImages[0],
      title: legacyData.main.title,
      subtitle: legacyData.main.highlights.join(" · "),
    },
    hotelInfo: {
      name: legacyData.main.title,
      description: legacyData.main.description,
      location: legacyData.main.location,
      checkInTime: legacyData.main.checkInTime,
      checkOutTime: legacyData.main.checkOutTime,
      phoneNumber: legacyData.main.phoneNumber,
      email: legacyData.main.email,
      mainImage: legacyData.main.bannerImages[1],
      gallery: [],
    },
    rooms: legacyData.rooms.map((room) => ({
      id: room.roomId,
      image: room.images[0],
      title: room.name,
      description: room.description,
      price: room.price,
      capacity: room.capacity,
      bedType: room.bedType,
      roomSize: room.roomSize,
    })),
    facilities: [],
  };
}

// 새로운 구조를 레거시 형식으로 변환 (역변환)
export function convertNewToLegacyFormat(newData: HotelContentData): HotelData {
  return {
    main: {
      title: newData.hotelInfo.name,
      bannerImages: [newData.banner.image || "", newData.hotelInfo.mainImage || ""].filter((img) => img),
      highlights: newData.banner.subtitle ? newData.banner.subtitle.split(" · ") : [],
      description: newData.hotelInfo.description,
      location: newData.hotelInfo.location,
      checkInTime: newData.hotelInfo.checkInTime,
      checkOutTime: newData.hotelInfo.checkOutTime,
      phoneNumber: newData.hotelInfo.phoneNumber,
      email: newData.hotelInfo.email,
    },
    rooms: newData.rooms.map((room, index) => ({
      roomId: room.id || `ROOM_${String(index + 1).padStart(3, "0")}`,
      name: room.title || "",
      images: [room.image || ""],
      amenities: [],
      price: room.price || 0,
      capacity: room.capacity,
      bedType: room.bedType,
      roomSize: room.roomSize,
      description: room.description,
    })),
  };
}
