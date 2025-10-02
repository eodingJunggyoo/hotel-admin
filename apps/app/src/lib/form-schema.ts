import { z } from "zod";

/**
 * 새로운 계층형 구조를 위한 폼 스키마 정의
 * Page-Section-항목-내용 구조와 매칭
 */

// ============================================
// 공통 유효성 검증 헬퍼
// ============================================

// URL 유효성 검증 (선택적 - 빈 문자열 허용)
const optionalUrlSchema = z
  .string()
  .refine((val) => !val || val === "" || z.string().url().safeParse(val).success, {
    message: "유효한 URL 형식이 아닙니다",
  })
  .default("");

// 이메일 유효성 검증 (선택적)
const optionalEmailSchema = z
  .string()
  .refine((val) => !val || val === "" || z.string().email().safeParse(val).success, {
    message: "유효한 이메일 형식이 아닙니다",
  })
  .default("");

// 전화번호 유효성 검증 (선택적)
const optionalPhoneSchema = z
  .string()
  .refine(
    (val) =>
      !val ||
      val === "" ||
      /^(0[2-9][0-9]{1,2}-?[0-9]{3,4}-?[0-9]{4}|01[0-9]-?[0-9]{3,4}-?[0-9]{4}|[0-9]{2,3}-[0-9]{3,4}-[0-9]{4})$/.test(
        val
      ),
    {
      message: "유효한 전화번호 형식이 아닙니다 (예: 02-1234-5678, 010-1234-5678)",
    }
  )
  .default("");

// 시간 형식 검증 (HH:MM)
const optionalTimeSchema = z
  .string()
  .refine((val) => !val || val === "" || /^([01]?[0-9]|2[0-3]):[0-5][0-9]$/.test(val), {
    message: "시간은 HH:MM 형식이어야 합니다 (예: 15:00)",
  })
  .default("");

// ============================================
// 헤더 폼 스키마
// ============================================
export const headerFormSchema = z.object({
  logoImage: optionalUrlSchema,
});

// ============================================
// Section_01: 메인 배너 폼 스키마
// ============================================
export const bannerFormSchema = z.object({
  image: optionalUrlSchema,
  title: z.string().max(100, "배너 타이틀은 100자를 초과할 수 없습니다").default(""),
  subtitle: z.string().max(200, "배너 소개글은 200자를 초과할 수 없습니다").default(""),
});

// ============================================
// Section_02: 호텔 소개 폼 스키마
// ============================================
export const galleryItemFormSchema = z.object({
  image: optionalUrlSchema,
  title: z.string().max(100, "갤러리 타이틀은 100자를 초과할 수 없습니다").default(""),
  description: z.string().max(500, "갤러리 설명은 500자를 초과할 수 없습니다").default(""),
});

export const hotelInfoFormSchema = z.object({
  name: z.string().min(1, "호텔 이름은 필수입니다").max(100, "호텔 이름은 100자를 초과할 수 없습니다"),
  description: z.string().max(2000, "호텔 소개는 2000자를 초과할 수 없습니다").default(""),
  location: z.string().max(200, "위치는 200자를 초과할 수 없습니다").default(""),
  checkInTime: optionalTimeSchema,
  checkOutTime: optionalTimeSchema,
  phoneNumber: optionalPhoneSchema,
  email: optionalEmailSchema,
  mainImage: optionalUrlSchema,
  gallery: z.array(galleryItemFormSchema).default([]),
});

// ============================================
// Section_03: 객실 정보 폼 스키마
// ============================================
export const roomItemFormSchema = z.object({
  id: z.string().default(""),
  image: optionalUrlSchema,
  title: z.string().max(100, "객실 타이틀은 100자를 초과할 수 없습니다").default(""),
  description: z.string().max(1000, "객실 설명은 1000자를 초과할 수 없습니다").default(""),
  price: z.coerce.number().nonnegative("객실 가격은 0 이상이어야 합니다").int("객실 가격은 정수여야 합니다").optional(),
  capacity: z.coerce
    .number()
    .int("수용 인원은 정수여야 합니다")
    .min(1, "수용 인원은 최소 1명이어야 합니다")
    .max(20, "수용 인원은 최대 20명까지 가능합니다")
    .optional(),
  bedType: z.string().max(50, "침대 타입은 50자를 초과할 수 없습니다").default(""),
  roomSize: z.coerce.number().positive("객실 크기는 양수여야 합니다").optional(),
});

// ============================================
// Section_04: 편의 시설 폼 스키마
// ============================================
export const facilityItemFormSchema = z.object({
  id: z.string().default(""),
  image: optionalUrlSchema,
  name: z.string().max(100, "시설 이름은 100자를 초과할 수 없습니다").default(""),
  description: z.string().max(500, "시설 설명은 500자를 초과할 수 없습니다").default(""),
});

// ============================================
// 전체 호텔 콘텐츠 폼 스키마
// ============================================
export const hotelContentFormSchema = z.object({
  header: headerFormSchema,
  banner: bannerFormSchema,
  hotelInfo: hotelInfoFormSchema,
  rooms: z.array(roomItemFormSchema).default([]),
  facilities: z.array(facilityItemFormSchema).default([]),
});

// ============================================
// 타입 명시적 정의 (Zod 추론 문제 회피)
// ============================================
export type HeaderFormData = {
  logoImage: string;
};

export type BannerFormData = {
  image: string;
  title: string;
  subtitle: string;
};

export type GalleryItemFormData = {
  image: string;
  title: string;
  description: string;
};

export type HotelInfoFormData = {
  name: string;
  description: string;
  location: string;
  checkInTime: string;
  checkOutTime: string;
  phoneNumber: string;
  email: string;
  mainImage: string;
  gallery: GalleryItemFormData[];
};

export type RoomItemFormData = {
  id: string;
  image: string;
  title: string;
  description: string;
  price?: number;
  capacity?: number;
  bedType: string;
  roomSize?: number;
};

export type FacilityItemFormData = {
  id: string;
  image: string;
  name: string;
  description: string;
};

export type HotelContentFormData = {
  header: HeaderFormData;
  banner: BannerFormData;
  hotelInfo: HotelInfoFormData;
  rooms: RoomItemFormData[];
  facilities: FacilityItemFormData[];
};

// ============================================
// 기본값 생성 함수
// ============================================

export function getDefaultHeaderData(): HeaderFormData {
  return {
    logoImage: "",
  };
}

export function getDefaultBannerData(): BannerFormData {
  return {
    image: "",
    title: "",
    subtitle: "",
  };
}

export function getDefaultGalleryItemData(): GalleryItemFormData {
  return {
    image: "",
    title: "",
    description: "",
  };
}

export function getDefaultHotelInfoData(): HotelInfoFormData {
  return {
    name: "",
    description: "",
    location: "",
    checkInTime: "",
    checkOutTime: "",
    phoneNumber: "",
    email: "",
    mainImage: "",
    gallery: [],
  };
}

export function getDefaultRoomItemData(): RoomItemFormData {
  return {
    id: "",
    image: "",
    title: "",
    description: "",
    price: undefined,
    capacity: undefined,
    bedType: "",
    roomSize: undefined,
  };
}

export function getDefaultFacilityItemData(): FacilityItemFormData {
  return {
    id: "",
    image: "",
    name: "",
    description: "",
  };
}

export function getDefaultHotelContentData(): HotelContentFormData {
  return {
    header: getDefaultHeaderData(),
    banner: getDefaultBannerData(),
    hotelInfo: getDefaultHotelInfoData(),
    rooms: [],
    facilities: [],
  };
}

// ============================================
// 필드 도움말 텍스트
// ============================================
export const FIELD_HELP_TEXT = {
  header: {
    logoImage: "호텔 로고 이미지 URL을 입력하세요",
  },
  banner: {
    image: "메인 배너에 표시될 이미지 URL을 입력하세요",
    title: "배너에 표시될 메인 타이틀을 입력하세요",
    subtitle: "배너에 표시될 소개글을 입력하세요",
  },
  hotelInfo: {
    name: "호텔의 공식 명칭을 입력하세요",
    description: "호텔에 대한 상세한 소개를 입력하세요",
    location: "호텔의 주소나 위치 정보를 입력하세요",
    checkInTime: "체크인 가능 시간을 HH:MM 형식으로 입력하세요 (예: 15:00)",
    checkOutTime: "체크아웃 시간을 HH:MM 형식으로 입력하세요 (예: 11:00)",
    phoneNumber: "호텔 대표 전화번호를 입력하세요",
    email: "호텔 대표 이메일 주소를 입력하세요",
    mainImage: "호텔 대표 이미지 URL을 입력하세요",
  },
  gallery: {
    image: "갤러리 이미지 URL을 입력하세요",
    title: "갤러리 항목의 제목을 입력하세요",
    description: "갤러리 항목에 대한 설명을 입력하세요",
  },
  rooms: {
    image: "객실 사진 URL을 입력하세요",
    title: "객실의 이름이나 타입을 입력하세요",
    description: "객실에 대한 상세한 설명을 입력하세요",
    price: "1박 기준 객실 요금을 원 단위로 입력하세요",
    capacity: "객실 최대 수용 인원을 입력하세요",
    bedType: "침대 타입을 입력하세요 (예: 더블베드, 트윈베드)",
    roomSize: "객실 크기를 제곱미터(㎡) 단위로 입력하세요",
  },
  facilities: {
    image: "시설 이미지 URL을 입력하세요",
    name: "시설 또는 서비스의 이름을 입력하세요 (예: 수영장, 피트니스센터)",
    description: "시설에 대한 상세한 설명을 입력하세요",
  },
} as const;
