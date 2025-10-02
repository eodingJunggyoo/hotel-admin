import { z } from "zod";

/**
 * 새로운 계층형 엑셀 구조를 위한 Zod 스키마 정의
 * Page-Section-항목-내용 구조
 */

// ============================================
// 공통 유효성 검증 헬퍼
// ============================================

// URL 유효성 검증 (선택적 - 빈 문자열 허용)
const optionalUrlSchema = z
  .string()
  .refine((val) => !val || z.string().url().safeParse(val).success, {
    message: "유효한 URL 형식이 아닙니다",
  })
  .optional()
  .transform((val) => (val && val.trim() ? val : undefined));

// 필수 URL
const requiredUrlSchema = z.string().url("유효한 URL 형식이 아닙니다");

// 이메일 유효성 검증 (선택적)
const emailSchema = z
  .string()
  .refine((val) => !val || z.string().email().safeParse(val).success, {
    message: "유효한 이메일 형식이 아닙니다",
  })
  .optional()
  .transform((val) => (val && val.trim() ? val : undefined));

// 전화번호 유효성 검증 (선택적)
const phoneSchema = z
  .string()
  .refine(
    (val) =>
      !val ||
      /^(0[2-9][0-9]{1,2}-?[0-9]{3,4}-?[0-9]{4}|01[0-9]-?[0-9]{3,4}-?[0-9]{4}|[0-9]{2,3}-[0-9]{3,4}-[0-9]{4})$/.test(
        val
      ),
    {
      message: "유효한 전화번호 형식이 아닙니다 (예: 02-1234-5678, 010-1234-5678)",
    }
  )
  .optional()
  .transform((val) => (val && val.trim() ? val : undefined));

// 시간 형식 검증 (HH:MM)
const timeSchema = z
  .string()
  .refine((val) => !val || /^([01]?[0-9]|2[0-3]):[0-5][0-9]$/.test(val), {
    message: "시간은 HH:MM 형식이어야 합니다 (예: 15:00)",
  })
  .optional()
  .transform((val) => (val && val.trim() ? val : undefined));

// ============================================
// 헤더 스키마
// ============================================
export const headerSchema = z.object({
  logoImage: optionalUrlSchema,
});

// ============================================
// Section_01: 메인 배너 스키마
// ============================================
export const bannerSchema = z.object({
  image: optionalUrlSchema,
  title: z.string().max(100, "배너 타이틀은 100자를 초과할 수 없습니다").optional(),
  subtitle: z.string().max(200, "배너 소개글은 200자를 초과할 수 없습니다").optional(),
});

// ============================================
// Section_02: 호텔 소개 스키마
// ============================================
export const galleryItemSchema = z.object({
  image: optionalUrlSchema,
  title: z.string().max(100, "갤러리 타이틀은 100자를 초과할 수 없습니다").optional(),
  description: z.string().max(500, "갤러리 설명은 500자를 초과할 수 없습니다").optional(),
});

export const hotelInfoSchema = z.object({
  name: z.string().min(1, "호텔 이름은 필수입니다").max(100, "호텔 이름은 100자를 초과할 수 없습니다"),
  description: z.string().max(2000, "호텔 소개는 2000자를 초과할 수 없습니다").optional(),
  location: z.string().max(200, "위치는 200자를 초과할 수 없습니다").optional(),
  checkInTime: timeSchema,
  checkOutTime: timeSchema,
  phoneNumber: phoneSchema,
  email: emailSchema,
  mainImage: optionalUrlSchema,
  gallery: z.array(galleryItemSchema).default([]),
});

// ============================================
// Section_03: 객실 정보 스키마
// ============================================
export const roomItemSchema = z.object({
  id: z.string().optional(),
  image: optionalUrlSchema,
  title: z.string().max(100, "객실 타이틀은 100자를 초과할 수 없습니다").optional(),
  description: z.string().max(1000, "객실 설명은 1000자를 초과할 수 없습니다").optional(),
  price: z.number().nonnegative("객실 가격은 0 이상이어야 합니다").int("객실 가격은 정수여야 합니다").optional(),
  capacity: z
    .number()
    .int("수용 인원은 정수여야 합니다")
    .min(1, "수용 인원은 최소 1명이어야 합니다")
    .max(20, "수용 인원은 최대 20명까지 가능합니다")
    .optional(),
  bedType: z.string().max(50, "침대 타입은 50자를 초과할 수 없습니다").optional(),
  roomSize: z.number().positive("객실 크기는 양수여야 합니다").optional(),
});

// ============================================
// Section_04: 편의 시설 스키마
// ============================================
export const facilityItemSchema = z.object({
  id: z.string().optional(),
  image: optionalUrlSchema,
  name: z.string().max(100, "시설 이름은 100자를 초과할 수 없습니다").optional(),
  description: z.string().max(500, "시설 설명은 500자를 초과할 수 없습니다").optional(),
});

// ============================================
// 전체 호텔 콘텐츠 스키마
// ============================================
export const hotelContentSchema = z.object({
  header: headerSchema,
  banner: bannerSchema,
  hotelInfo: hotelInfoSchema,
  rooms: z.array(roomItemSchema).default([]),
  facilities: z.array(facilityItemSchema).default([]),
});

// 타입 추출
export type HeaderData = z.infer<typeof headerSchema>;
export type BannerData = z.infer<typeof bannerSchema>;
export type GalleryItemData = z.infer<typeof galleryItemSchema>;
export type HotelInfoData = z.infer<typeof hotelInfoSchema>;
export type RoomItemData = z.infer<typeof roomItemSchema>;
export type FacilityItemData = z.infer<typeof facilityItemSchema>;
export type HotelContentData = z.infer<typeof hotelContentSchema>;

// ============================================
// 레거시 스키마 (기존 코드 호환)
// ============================================
const legacyUrlSchema = z.string().url("유효한 URL 형식이 아닙니다");
const legacyEmailSchema = z.string().email("유효한 이메일 형식이 아닙니다").or(z.string().length(0));
const legacyPhoneSchema = z
  .string()
  .regex(
    /^(0[2-9][0-9]{1,2}-?[0-9]{3,4}-?[0-9]{4}|01[0-9]-?[0-9]{3,4}-?[0-9]{4}|[0-9]{2,3}-[0-9]{3,4}-[0-9]{4})$/,
    "유효한 전화번호 형식이 아닙니다"
  )
  .or(z.string().length(0));
const legacyTimeSchema = z
  .string()
  .regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, "시간은 HH:MM 형식이어야 합니다 (예: 15:00)")
  .or(z.string().length(0));

export const mainSheetSchema = z.object({
  title: z.string().min(1, "호텔명은 필수입니다").max(100, "호텔명은 100자를 초과할 수 없습니다"),
  bannerImages: z
    .array(legacyUrlSchema)
    .min(1, "최소 1개의 배너 이미지가 필요합니다")
    .max(10, "배너 이미지는 최대 10개까지 가능합니다"),
  highlights: z.array(z.string().min(1, "하이라이트는 빈 문자열일 수 없습니다")).optional().default([]),
  description: z.string().max(1000, "설명은 1000자를 초과할 수 없습니다").optional(),
  location: z.string().max(200, "위치는 200자를 초과할 수 없습니다").optional(),
  checkInTime: legacyTimeSchema.optional(),
  checkOutTime: legacyTimeSchema.optional(),
  phoneNumber: legacyPhoneSchema.optional(),
  email: legacyEmailSchema.optional(),
});

export const roomSchema = z.object({
  roomId: z.string().min(1, "객실 ID는 필수입니다").max(50, "객실 ID는 50자를 초과할 수 없습니다"),
  name: z.string().min(1, "객실명은 필수입니다").max(100, "객실명은 100자를 초과할 수 없습니다"),
  images: z
    .array(legacyUrlSchema)
    .min(1, "최소 1개의 객실 이미지가 필요합니다")
    .max(20, "객실 이미지는 최대 20개까지 가능합니다"),
  amenities: z.array(z.string().min(1, "어메니티는 빈 문자열일 수 없습니다")).optional().default([]),
  price: z.number().nonnegative("가격은 0 이상이어야 합니다").int("가격은 정수여야 합니다"),
  capacity: z
    .number()
    .int("수용 인원은 정수여야 합니다")
    .min(1, "수용 인원은 최소 1명이어야 합니다")
    .max(20, "수용 인원은 최대 20명까지 가능합니다")
    .optional(),
  bedType: z.string().max(50, "침대 타입은 50자를 초과할 수 없습니다").optional(),
  roomSize: z.number().positive("객실 크기는 양수여야 합니다").optional(),
  description: z.string().max(500, "객실 설명은 500자를 초과할 수 없습니다").optional(),
});

export const hotelDataSchema = z.object({
  main: mainSheetSchema,
  rooms: z.array(roomSchema).min(1, "최소 1개의 객실 정보가 필요합니다"),
});

export type MainSheetData = z.infer<typeof mainSheetSchema>;
export type RoomData = z.infer<typeof roomSchema>;
export type HotelData = z.infer<typeof hotelDataSchema>;

// ============================================
// 유틸리티 함수
// ============================================

/**
 * 중복 키 검증 함수
 */
export function validateUniqueRoomIds(rooms: RoomData[]): string[] {
  const roomIds = rooms.map((room) => room.roomId);
  const duplicates: string[] = [];
  const seen = new Set<string>();

  for (const roomId of roomIds) {
    if (seen.has(roomId)) {
      if (!duplicates.includes(roomId)) {
        duplicates.push(roomId);
      }
    } else {
      seen.add(roomId);
    }
  }

  return duplicates;
}

/**
 * 배열 문자열을 배열로 변환하는 헬퍼 함수
 * 예: "image1.jpg,image2.jpg,image3.jpg" -> ["image1.jpg", "image2.jpg", "image3.jpg"]
 */
export function parseArrayFromString(value: string | string[]): string[] {
  if (Array.isArray(value)) {
    return value.filter((item) => item.trim().length > 0);
  }

  if (typeof value === "string" && value.trim().length > 0) {
    return value
      .split(",")
      .map((item) => item.trim())
      .filter((item) => item.length > 0);
  }

  return [];
}

/**
 * 숫자 문자열을 숫자로 변환하는 헬퍼 함수
 */
export function parseNumberFromString(value: string | number): number | null {
  if (typeof value === "number") {
    return isNaN(value) ? null : value;
  }

  if (typeof value === "string") {
    const trimmed = value.trim();
    if (trimmed === "") return null;

    const parsed = Number(trimmed);
    return isNaN(parsed) ? null : parsed;
  }

  return null;
}
