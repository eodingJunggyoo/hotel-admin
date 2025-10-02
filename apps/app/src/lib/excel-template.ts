/**
 * 엑셀 템플릿 생성 및 샘플 데이터 유틸리티
 * 새로운 계층형 구조 (Page-Section-항목-내용)
 */

import * as XLSX from "xlsx";

/**
 * 계층형 엑셀 구조의 헤더
 */
export const HIERARCHICAL_HEADERS = ["Page", "Section", "항목", "내용"] as const;

/**
 * 새로운 계층형 샘플 데이터 (실제 이미지 URL 사용)
 */
export const SAMPLE_HIERARCHICAL_DATA = [
  // 헤더
  { Page: "헤더", Section: "", 항목: "로고 이미지", 내용: "" },

  // Section_01: 메인 배너
  {
    Page: "메인",
    Section: "Section_01 (메인 배너)",
    항목: "메인 배너 이미지",
    내용: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80",
  },
  { Page: "", Section: "", 항목: "메인 배너 타이틀", 내용: "럭셔리한 휴식을 경험하세요" },
  { Page: "", Section: "", 항목: "메인 배너 소개글", 내용: "서울 중심에서 누리는 최상의 편안함" },

  // Section_02: 호텔 소개
  { Page: "", Section: "Section_02 (호텔 소개)", 항목: "호텔 이름", 내용: "그랜드 호텔 서울" },
  { Page: "", Section: "", 항목: "호텔 소개", 내용: "서울 시내 중심가에 위치한 5성급 럭셔리 호텔입니다." },
  { Page: "", Section: "", 항목: "호텔 위치", 내용: "서울특별시 중구 명동길 123" },
  { Page: "", Section: "", 항목: "체크인 시간", 내용: "15:00" },
  { Page: "", Section: "", 항목: "체크아웃 시간", 내용: "11:00" },
  { Page: "", Section: "", 항목: "전화번호", 내용: "02-1234-5678" },
  { Page: "", Section: "", 항목: "이메일", 내용: "info@grandhotel.co.kr" },
  {
    Page: "",
    Section: "",
    항목: "대표 이미지",
    내용: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1600&q=80",
  },

  // 갤러리
  {
    Page: "",
    Section: "",
    항목: "01_갤러리 이미지",
    내용: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80",
  },
  { Page: "", Section: "", 항목: "01_갤러리 타이틀", 내용: "로비" },
  { Page: "", Section: "", 항목: "01_갤러리 설명", 내용: "넓고 고급스러운 로비 공간" },
  {
    Page: "",
    Section: "",
    항목: "02_갤러리 이미지",
    내용: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
  },
  { Page: "", Section: "", 항목: "02_갤러리 타이틀", 내용: "레스토랑" },
  { Page: "", Section: "", 항목: "02_갤러리 설명", 내용: "미슐랭 스타 셰프의 정통 요리" },
  {
    Page: "",
    Section: "",
    항목: "03_갤러리 이미지",
    내용: "https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?w=800&q=80",
  },
  { Page: "", Section: "", 항목: "03_갤러리 타이틀", 내용: "루프탑 바" },
  { Page: "", Section: "", 항목: "03_갤러리 설명", 내용: "서울 야경을 감상할 수 있는 루프탑" },

  // Section_03: 객실 정보
  {
    Page: "",
    Section: "Section_03 (객실 정보)",
    항목: "01_객실 이미지",
    내용: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80",
  },
  { Page: "", Section: "", 항목: "01_객실 타이틀", 내용: "디럭스 더블룸" },
  {
    Page: "",
    Section: "",
    항목: "01_객실 설명",
    내용: "넓고 편안한 디럭스 더블룸으로 도심 전망을 즐기실 수 있습니다.",
  },
  { Page: "", Section: "", 항목: "01_객실 가격", 내용: "150000" },
  { Page: "", Section: "", 항목: "01_수용인원", 내용: "2" },
  { Page: "", Section: "", 항목: "01_침대타입", 내용: "더블베드" },
  { Page: "", Section: "", 항목: "01_객실크기", 내용: "30" },

  {
    Page: "",
    Section: "",
    항목: "02_객실 이미지",
    내용: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
  },
  { Page: "", Section: "", 항목: "02_객실 타이틀", 내용: "이그제큐티브 스위트" },
  { Page: "", Section: "", 항목: "02_객실 설명", 내용: "별도의 거실과 침실을 갖춘 최고급 스위트룸입니다." },
  { Page: "", Section: "", 항목: "02_객실 가격", 내용: "300000" },
  { Page: "", Section: "", 항목: "02_수용인원", 내용: "4" },
  { Page: "", Section: "", 항목: "02_침대타입", 내용: "킹베드" },
  { Page: "", Section: "", 항목: "02_객실크기", 내용: "60" },

  {
    Page: "",
    Section: "",
    항목: "03_객실 이미지",
    내용: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
  },
  { Page: "", Section: "", 항목: "03_객실 타이틀", 내용: "스탠다드 트윈룸" },
  { Page: "", Section: "", 항목: "03_객실 설명", 내용: "깔끔하고 경제적인 스탠다드 룸입니다." },
  { Page: "", Section: "", 항목: "03_객실 가격", 내용: "100000" },
  { Page: "", Section: "", 항목: "03_수용인원", 내용: "2" },
  { Page: "", Section: "", 항목: "03_침대타입", 내용: "트윈베드" },
  { Page: "", Section: "", 항목: "03_객실크기", 내용: "25" },

  // Section_04: 편의 시설
  {
    Page: "",
    Section: "Section_04 (편의 시설)",
    항목: "01_시설 이미지",
    내용: "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=800&q=80",
  },
  { Page: "", Section: "", 항목: "01_시설 이름", 내용: "실내 수영장" },
  { Page: "", Section: "", 항목: "01_시설 설명", 내용: "연중 이용 가능한 온수 수영장" },

  {
    Page: "",
    Section: "",
    항목: "02_시설 이미지",
    내용: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80",
  },
  { Page: "", Section: "", 항목: "02_시설 이름", 내용: "피트니스 센터" },
  { Page: "", Section: "", 항목: "02_시설 설명", 내용: "최신 운동 기구를 갖춘 24시간 피트니스" },
];

/**
 * 빈 템플릿 데이터 (항목만 있고 내용은 비어있음)
 */
export const TEMPLATE_HIERARCHICAL_DATA = [
  // 헤더
  { Page: "헤더", Section: "", 항목: "로고 이미지", 내용: "" },

  // Section_01: 메인 배너
  { Page: "메인", Section: "Section_01 (메인 배너)", 항목: "메인 배너 이미지", 내용: "" },
  { Page: "", Section: "", 항목: "메인 배너 타이틀", 내용: "" },
  { Page: "", Section: "", 항목: "메인 배너 소개글", 내용: "" },

  // Section_02: 호텔 소개
  { Page: "", Section: "Section_02 (호텔 소개)", 항목: "호텔 이름", 내용: "" },
  { Page: "", Section: "", 항목: "호텔 소개", 내용: "" },
  { Page: "", Section: "", 항목: "호텔 위치", 내용: "" },
  { Page: "", Section: "", 항목: "체크인 시간", 내용: "" },
  { Page: "", Section: "", 항목: "체크아웃 시간", 내용: "" },
  { Page: "", Section: "", 항목: "전화번호", 내용: "" },
  { Page: "", Section: "", 항목: "이메일", 내용: "" },
  { Page: "", Section: "", 항목: "대표 이미지", 내용: "" },
  { Page: "", Section: "", 항목: "01_갤러리 이미지", 내용: "" },
  { Page: "", Section: "", 항목: "01_갤러리 타이틀", 내용: "" },
  { Page: "", Section: "", 항목: "01_갤러리 설명", 내용: "" },
  { Page: "", Section: "", 항목: "02_갤러리 이미지", 내용: "" },
  { Page: "", Section: "", 항목: "02_갤러리 타이틀", 내용: "" },
  { Page: "", Section: "", 항목: "02_갤러리 설명", 내용: "" },

  // Section_03: 객실 정보
  { Page: "", Section: "Section_03 (객실 정보)", 항목: "01_객실 이미지", 내용: "" },
  { Page: "", Section: "", 항목: "01_객실 타이틀", 내용: "" },
  { Page: "", Section: "", 항목: "01_객실 설명", 내용: "" },
  { Page: "", Section: "", 항목: "01_객실 가격", 내용: "" },
  { Page: "", Section: "", 항목: "01_수용인원", 내용: "" },
  { Page: "", Section: "", 항목: "01_침대타입", 내용: "" },
  { Page: "", Section: "", 항목: "01_객실크기", 내용: "" },
  { Page: "", Section: "", 항목: "02_객실 이미지", 내용: "" },
  { Page: "", Section: "", 항목: "02_객실 타이틀", 내용: "" },
  { Page: "", Section: "", 항목: "02_객실 설명", 내용: "" },
  { Page: "", Section: "", 항목: "02_객실 가격", 내용: "" },
  { Page: "", Section: "", 항목: "02_수용인원", 내용: "" },
  { Page: "", Section: "", 항목: "02_침대타입", 내용: "" },
  { Page: "", Section: "", 항목: "02_객실크기", 내용: "" },

  // Section_04: 편의 시설
  { Page: "", Section: "Section_04 (편의 시설)", 항목: "01_시설 이미지", 내용: "" },
  { Page: "", Section: "", 항목: "01_시설 이름", 내용: "" },
  { Page: "", Section: "", 항목: "01_시설 설명", 내용: "" },
  { Page: "", Section: "", 항목: "02_시설 이미지", 내용: "" },
  { Page: "", Section: "", 항목: "02_시설 이름", 내용: "" },
  { Page: "", Section: "", 항목: "02_시설 설명", 내용: "" },
];

/**
 * 계층형 엑셀 파일 생성
 */
export function generateHierarchicalExcel(data: typeof SAMPLE_HIERARCHICAL_DATA, fileName = "hotel-template.xlsx") {
  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "호텔콘텐츠");

  // 컬럼 너비 설정
  worksheet["!cols"] = [
    { wch: 10 }, // Page
    { wch: 25 }, // Section
    { wch: 20 }, // 항목
    { wch: 50 }, // 내용
  ];

  return XLSX.write(workbook, { type: "buffer", bookType: "xlsx" });
}

/**
 * 샘플 엑셀 파일 생성 (데이터 포함)
 */
export function generateSampleExcel() {
  return generateHierarchicalExcel(SAMPLE_HIERARCHICAL_DATA, "hotel-sample.xlsx");
}

/**
 * 템플릿 엑셀 파일 생성 (빈 템플릿)
 */
export function generateTemplateExcel() {
  return generateHierarchicalExcel(TEMPLATE_HIERARCHICAL_DATA, "hotel-template.xlsx");
}

// ============================================
// 레거시 데이터 (기존 코드 호환)
// ============================================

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

/**
 * 엑셀 템플릿 헤더 정의
 */
export const EXCEL_HEADERS = {
  MAIN: ["호텔명", "배너이미지", "하이라이트", "설명", "위치", "체크인시간", "체크아웃시간", "전화번호", "이메일"],
  ROOMS: ["객실ID", "객실명", "이미지", "어메니티", "가격", "수용인원", "침대타입", "객실크기", "설명"],
} as const;
