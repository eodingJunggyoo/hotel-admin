/**
 * 폼 필드와 프리뷰 요소 간의 매핑을 관리하는 유틸리티
 * T-009: 프리뷰-폼 동기화 및 하이라이트 인터랙션 구현
 */

export type FieldKey =
  // 메인 섹션 필드
  | "main.title"
  | "main.description"
  | "main.location"
  | "main.checkInTime"
  | "main.checkOutTime"
  | "main.phoneNumber"
  | "main.email"
  | "main.bannerImages"
  | "main.highlights"
  // 객실 섹션 필드 (동적 인덱스)
  | `rooms.${number}.name`
  | `rooms.${number}.description`
  | `rooms.${number}.price`
  | `rooms.${number}.capacity`
  | `rooms.${number}.bedType`
  | `rooms.${number}.roomSize`
  | `rooms.${number}.images`
  | `rooms.${number}.amenities`;

/**
 * 필드 키를 CSS 셀렉터로 변환하는 매핑
 */
export const FIELD_SELECTOR_MAP: Record<string, string> = {
  // 메인 섹션
  "main.title": '[data-field="main.title"]',
  "main.description": '[data-field="main.description"]',
  "main.location": '[data-field="main.location"]',
  "main.checkInTime": '[data-field="main.checkInTime"]',
  "main.checkOutTime": '[data-field="main.checkOutTime"]',
  "main.phoneNumber": '[data-field="main.phoneNumber"]',
  "main.email": '[data-field="main.email"]',
  "main.bannerImages": '[data-field="main.bannerImages"]',
  "main.highlights": '[data-field="main.highlights"]',
};

/**
 * 동적 필드 키를 CSS 셀렉터로 변환
 */
export function getFieldSelector(fieldKey: string): string {
  // 정적 매핑에서 먼저 찾기
  if (FIELD_SELECTOR_MAP[fieldKey]) {
    return FIELD_SELECTOR_MAP[fieldKey];
  }

  // 동적 객실 필드 처리 (rooms.0.name -> [data-field="rooms.0.name"])
  if (fieldKey.startsWith("rooms.")) {
    return `[data-field="${fieldKey}"]`;
  }

  // 기본값
  return `[data-field="${fieldKey}"]`;
}

/**
 * 폼 필드 이름을 매핑 키로 변환
 * react-hook-form의 필드 이름을 우리의 매핑 키로 변환
 */
export function getFieldKey(fieldName: string): string {
  // react-hook-form 배열 표기법 변환 (rooms[0].name -> rooms.0.name)
  return fieldName.replace(/\[(\d+)\]/g, ".$1");
}

/**
 * 매핑 키에서 폼 필드 이름으로 변환
 * 우리의 매핑 키를 react-hook-form 필드 이름으로 변환
 */
export function getFormFieldName(fieldKey: string): string {
  // 점 표기법을 배열 표기법으로 변환 (rooms.0.name -> rooms[0].name)
  return fieldKey.replace(/\.(\d+)\./g, "[$1].");
}

/**
 * 필드가 유효한 매핑 키인지 확인
 */
export function isValidFieldKey(fieldKey: string): boolean {
  // 메인 섹션 필드
  if (fieldKey.startsWith("main.")) {
    const mainFields = [
      "title",
      "description",
      "location",
      "checkInTime",
      "checkOutTime",
      "phoneNumber",
      "email",
      "bannerImages",
      "highlights",
    ];
    const fieldName = fieldKey.replace("main.", "");
    return mainFields.includes(fieldName);
  }

  // 객실 섹션 필드
  if (fieldKey.startsWith("rooms.")) {
    const roomFieldPattern = /^rooms\.\d+\.(name|description|price|capacity|bedType|roomSize|images|amenities)$/;
    return roomFieldPattern.test(fieldKey);
  }

  return false;
}

/**
 * 필드 키에서 사용자 친화적인 라벨 생성
 */
export function getFieldLabel(fieldKey: string): string {
  const labelMap: Record<string, string> = {
    "main.title": "호텔명",
    "main.description": "호텔 설명",
    "main.location": "위치",
    "main.checkInTime": "체크인 시간",
    "main.checkOutTime": "체크아웃 시간",
    "main.phoneNumber": "전화번호",
    "main.email": "이메일",
    "main.bannerImages": "배너 이미지",
    "main.highlights": "하이라이트",
  };

  // 정적 라벨
  if (labelMap[fieldKey]) {
    return labelMap[fieldKey];
  }

  // 동적 객실 라벨
  const roomMatch = fieldKey.match(/^rooms\.(\d+)\.(.+)$/);
  if (roomMatch) {
    const [, roomIndex, fieldName] = roomMatch;
    const roomNumber = parseInt(roomIndex) + 1;

    const roomFieldLabels: Record<string, string> = {
      name: "객실명",
      description: "객실 설명",
      price: "가격",
      capacity: "수용인원",
      bedType: "침대 타입",
      roomSize: "객실 크기",
      images: "객실 이미지",
      amenities: "편의시설",
    };

    const fieldLabel = roomFieldLabels[fieldName] || fieldName;
    return `${roomNumber}번 객실 ${fieldLabel}`;
  }

  return fieldKey;
}

/**
 * 필드 키가 배열 필드인지 확인
 */
export function isArrayField(fieldKey: string): boolean {
  return (
    fieldKey.endsWith(".bannerImages") ||
    fieldKey.endsWith(".highlights") ||
    fieldKey.endsWith(".images") ||
    fieldKey.endsWith(".amenities")
  );
}

/**
 * 필드 키에서 섹션 정보 추출
 */
export function getFieldSection(fieldKey: string): "main" | "rooms" {
  return fieldKey.startsWith("main.") ? "main" : "rooms";
}

/**
 * 객실 인덱스 추출
 */
export function getRoomIndex(fieldKey: string): number | null {
  const match = fieldKey.match(/^rooms\.(\d+)\./);
  return match ? parseInt(match[1]) : null;
}
