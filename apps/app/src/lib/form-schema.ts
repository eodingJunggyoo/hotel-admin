import { z } from "zod";

/**
 * 콘텐츠 관리 폼을 위한 Zod 스키마 정의
 * T-005에서 정의한 excel-validation 스키마를 기반으로 함
 */

// URL 유효성 검증 헬퍼
const urlSchema = z.string().url("유효한 URL 형식이 아닙니다");

// 이메일 유효성 검증 헬퍼 (빈 문자열도 허용)
const emailSchema = z.string().email("유효한 이메일 형식이 아닙니다").or(z.string().length(0));

// 전화번호 유효성 검증 헬퍼 (한국 전화번호 형식 - 빈 문자열도 허용)
const phoneSchema = z
  .string()
  .regex(/^(0[2-9][0-9]{1,2}-?[0-9]{3,4}-?[0-9]{4}|01[0-9]-?[0-9]{3,4}-?[0-9]{4})$/, "유효한 전화번호 형식이 아닙니다")
  .or(z.string().length(0));

// 시간 형식 검증 (HH:MM - 빈 문자열도 허용)
const timeSchema = z
  .string()
  .regex(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/, "시간은 HH:MM 형식이어야 합니다 (예: 15:00)")
  .or(z.string().length(0));

// 시설 폼 스키마
export const facilityFormSchema = z.object({
  name: z.string().min(1, "시설명은 필수입니다").max(100, "시설명은 100자를 초과할 수 없습니다"),
  image: z.string().url("유효한 URL 형식이 아닙니다").optional(),
  description: z.string().max(500, "시설 설명은 500자를 초과할 수 없습니다").optional(),
});

// 메인 섹션 폼 스키마
export const mainFormSchema = z.object({
  title: z.string().min(1, "호텔명은 필수입니다").max(100, "호텔명은 100자를 초과할 수 없습니다"),
  bannerImages: z
    .array(z.string().url("유효한 URL 형식이 아닙니다"))
    .min(1, "최소 1개의 배너 이미지가 필요합니다")
    .max(10, "배너 이미지는 최대 10개까지 가능합니다"),
  highlights: z.array(z.string().min(1, "하이라이트는 빈 문자열일 수 없습니다")).optional().default([]),
  description: z.string().max(1000, "설명은 1000자를 초과할 수 없습니다").optional(),
  location: z.string().max(200, "위치는 200자를 초과할 수 없습니다").optional(),
  checkInTime: timeSchema.optional(),
  checkOutTime: timeSchema.optional(),
  phoneNumber: phoneSchema.optional(),
  email: emailSchema.optional(),
  facilities: z.array(facilityFormSchema).optional().default([]),
});

// 객실 폼 스키마
export const roomFormSchema = z.object({
  roomId: z.string().min(1, "객실 ID는 필수입니다").max(50, "객실 ID는 50자를 초과할 수 없습니다"),
  name: z.string().min(1, "객실명은 필수입니다").max(100, "객실명은 100자를 초과할 수 없습니다"),
  images: z
    .array(z.string().url("유효한 URL 형식이 아닙니다"))
    .min(1, "최소 1개의 객실 이미지가 필요합니다")
    .max(20, "객실 이미지는 최대 20개까지 가능합니다"),
  amenities: z.array(z.string().min(1, "어메니티는 빈 문자열일 수 없습니다")).optional().default([]),
  price: z.coerce.number().nonnegative("가격은 0 이상이어야 합니다").int("가격은 정수여야 합니다"),
  capacity: z.coerce
    .number()
    .int("수용 인원은 정수여야 합니다")
    .min(1, "수용 인원은 최소 1명이어야 합니다")
    .max(20, "수용 인원은 최대 20명까지 가능합니다")
    .optional(),
  bedType: z.string().max(50, "침대 타입은 50자를 초과할 수 없습니다").optional(),
  roomSize: z.coerce.number().positive("객실 크기는 양수여야 합니다").optional(),
  description: z.string().max(500, "객실 설명은 500자를 초과할 수 없습니다").optional(),
});

// 전체 호텔 콘텐츠 폼 스키마
export const hotelContentFormSchema = z.object({
  main: mainFormSchema,
  rooms: z.array(roomFormSchema).min(1, "최소 1개의 객실 정보가 필요합니다"),
});

// 타입 추출
export type FacilityFormData = z.infer<typeof facilityFormSchema>;
export type MainFormData = z.infer<typeof mainFormSchema>;
export type RoomFormData = z.infer<typeof roomFormSchema>;
export type HotelContentFormData = z.infer<typeof hotelContentFormSchema>;

// 기본값 생성 함수
export function getDefaultMainData(): MainFormData {
  return {
    title: "",
    bannerImages: [""],
    highlights: [],
    description: "",
    location: "",
    checkInTime: "",
    checkOutTime: "",
    phoneNumber: "",
    email: "",
    facilities: [],
  };
}

export function getDefaultRoomData(): RoomFormData {
  return {
    roomId: "",
    name: "",
    images: [""],
    amenities: [],
    price: 0,
    capacity: 2,
    bedType: "",
    roomSize: 0,
    description: "",
  };
}

export function getDefaultHotelContentData(): HotelContentFormData {
  return {
    main: getDefaultMainData(),
    rooms: [getDefaultRoomData()],
  };
}

// 필드 도움말 텍스트
export const FIELD_HELP_TEXT = {
  main: {
    title: "호텔의 공식 명칭을 입력하세요",
    bannerImages: "호텔 메인 페이지에 표시될 배너 이미지 URL을 입력하세요",
    highlights: "호텔의 주요 특징이나 장점을 간단히 입력하세요",
    description: "호텔에 대한 상세한 설명을 입력하세요",
    location: "호텔의 주소나 위치 정보를 입력하세요",
    checkInTime: "체크인 가능 시간을 HH:MM 형식으로 입력하세요 (예: 15:00)",
    checkOutTime: "체크아웃 시간을 HH:MM 형식으로 입력하세요 (예: 11:00)",
    phoneNumber: "호텔 대표 전화번호를 입력하세요",
    email: "호텔 대표 이메일 주소를 입력하세요",
    facilities: "호텔에서 제공하는 시설 및 서비스를 입력하세요",
  },
  facilities: {
    name: "시설 또는 서비스의 이름을 입력하세요 (예: 수영장, 피트니스센터)",
    image: "시설 이미지 URL을 입력하세요",
    description: "시설에 대한 상세한 설명을 입력하세요",
  },
  rooms: {
    roomId: "객실을 구분하는 고유 ID를 입력하세요",
    name: "객실의 이름이나 타입을 입력하세요",
    images: "객실 사진 URL을 입력하세요",
    amenities: "객실에서 제공되는 편의시설을 입력하세요",
    price: "1박 기준 객실 요금을 원 단위로 입력하세요",
    capacity: "객실 최대 수용 인원을 입력하세요",
    bedType: "침대 타입을 입력하세요 (예: 더블베드, 트윈베드)",
    roomSize: "객실 크기를 제곱미터(㎡) 단위로 입력하세요",
    description: "객실에 대한 상세한 설명을 입력하세요",
  },
} as const;
