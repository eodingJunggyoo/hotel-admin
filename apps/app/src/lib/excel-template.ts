/**
 * 엑셀 템플릿 생성 및 샘플 데이터 유틸리티
 */

// 샘플 Main 시트 데이터
export const SAMPLE_MAIN_DATA = {
  호텔명: "그랜드 호텔 서울",
  배너이미지: "https://example.com/banner1.jpg,https://example.com/banner2.jpg",
  하이라이트: "시내 중심가 위치,무료 WiFi,24시간 룸서비스",
  설명: "서울 시내 중심가에 위치한 럭셔리 호텔입니다.",
  위치: "서울특별시 중구 명동",
  체크인시간: "15:00",
  체크아웃시간: "11:00",
  전화번호: "02-1234-5678",
  이메일: "info@grandhotel.co.kr",
};

// 샘플 Rooms 시트 데이터
export const SAMPLE_ROOMS_DATA = [
  {
    객실ID: "DELUXE_001",
    객실명: "디럭스 더블룸",
    이미지: "https://example.com/room1.jpg,https://example.com/room1-2.jpg",
    어메니티: "에어컨,미니바,무료 WiFi,헤어드라이어",
    가격: 150000,
    수용인원: 2,
    침대타입: "더블베드",
    객실크기: 30,
    설명: "넓고 편안한 디럭스 더블룸입니다.",
  },
  {
    객실ID: "SUITE_001",
    객실명: "이그제큐티브 스위트",
    이미지: "https://example.com/suite1.jpg,https://example.com/suite1-2.jpg,https://example.com/suite1-3.jpg",
    어메니티: "에어컨,미니바,무료 WiFi,헤어드라이어,금고,욕조",
    가격: 300000,
    수용인원: 4,
    침대타입: "킹베드",
    객실크기: 60,
    설명: "최고급 스위트룸으로 별도의 거실 공간을 제공합니다.",
  },
  {
    객실ID: "STANDARD_001",
    객실명: "스탠다드 트윈룸",
    이미지: "https://example.com/standard1.jpg",
    어메니티: "에어컨,무료 WiFi,헤어드라이어",
    가격: 100000,
    수용인원: 2,
    침대타입: "트윈베드",
    객실크기: 25,
    설명: "깔끔하고 경제적인 스탠다드 룸입니다.",
  },
];

// 에러가 있는 샘플 데이터 (테스트용)
export const SAMPLE_INVALID_ROOMS_DATA = [
  {
    객실ID: "", // 필수값 누락
    객실명: "디럭스 더블룸",
    이미지: "invalid-url", // 잘못된 URL
    어메니티: "에어컨,미니바",
    가격: "not-a-number", // 잘못된 숫자 형식
    수용인원: 2,
    침대타입: "더블베드",
    객실크기: 30,
  },
  {
    객실ID: "SUITE_001", // 중복 ID
    객실명: "이그제큐티브 스위트",
    이미지: "https://example.com/suite1.jpg",
    어메니티: "",
    가격: -100, // 음수 가격
    수용인원: 0, // 잘못된 수용인원
    침대타입: "킹베드",
    객실크기: 60,
  },
  {
    객실ID: "SUITE_001", // 중복 ID
    객실명: "", // 필수값 누락
    이미지: "https://example.com/standard1.jpg",
    어메니티: "에어컨",
    가격: 100000,
    수용인원: 2,
    침대타입: "트윈베드",
    객실크기: 25,
  },
];

/**
 * 엑셀 템플릿 헤더 정의
 */
export const EXCEL_HEADERS = {
  MAIN: ["호텔명", "배너이미지", "하이라이트", "설명", "위치", "체크인시간", "체크아웃시간", "전화번호", "이메일"],
  ROOMS: ["객실ID", "객실명", "이미지", "어메니티", "가격", "수용인원", "침대타입", "객실크기", "설명"],
} as const;

/**
 * 영어 헤더 매핑 (영어 템플릿 지원)
 */
export const ENGLISH_HEADERS = {
  MAIN: [
    "title",
    "bannerImages",
    "highlights",
    "description",
    "location",
    "checkInTime",
    "checkOutTime",
    "phoneNumber",
    "email",
  ],
  ROOMS: ["roomId", "name", "images", "amenities", "price", "capacity", "bedType", "roomSize", "description"],
} as const;
