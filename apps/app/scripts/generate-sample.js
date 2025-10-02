const XLSX = require("xlsx");
const fs = require("fs");
const path = require("path");

// 샘플 데이터
const SAMPLE_DATA = {
  main: {
    title: "그랜드 호텔 서울",
    bannerImages: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=400&fit=crop",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=400&fit=crop",
    ],
    highlights: ["도심 속 휴식", "최고급 서비스", "편리한 교통"],
    description: "서울 중심가에 위치한 프리미엄 호텔로, 비즈니스와 레저 모두에 완벽한 선택입니다.",
    location: "서울특별시 중구 명동길 123",
    phoneNumber: "02-1234-5678",
    email: "info@grandhotel.co.kr",
    checkInTime: "15:00",
    checkOutTime: "11:00",
  },
  rooms: [
    {
      roomId: "R001",
      name: "디럭스 더블룸",
      images: [
        "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&h=300&fit=crop",
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=300&fit=crop",
      ],
      amenities: ["무료 Wi-Fi", "미니바", "에어컨", "평면 TV"],
      price: 250000,
      capacity: 2,
      bedType: "더블 베드",
      roomSize: 35,
      description: "넓고 편안한 디럭스 더블룸으로 비즈니스 여행객에게 최적화되어 있습니다.",
    },
    {
      roomId: "R002",
      name: "프리미엄 스위트",
      images: [
        "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=400&h=300&fit=crop",
        "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=400&h=300&fit=crop",
      ],
      amenities: ["전용 라운지", "조식 포함", "무료 Wi-Fi", "미니바", "자쿠지"],
      price: 500000,
      capacity: 4,
      bedType: "킹 베드 + 소파베드",
      roomSize: 65,
      description: "럭셔리한 스위트룸으로 특별한 날이나 VIP 고객을 위한 최고급 객실입니다.",
    },
    {
      roomId: "R003",
      name: "패밀리 룸",
      images: ["https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop"],
      amenities: ["무료 Wi-Fi", "키즈 어메니티", "냉장고", "전자레인지"],
      price: 350000,
      capacity: 6,
      bedType: "더블 베드 + 이층침대",
      roomSize: 50,
      description: "가족 단위 여행객을 위한 넓은 객실로 아이들을 위한 특별한 시설을 제공합니다.",
    },
  ],
};

function generateSampleExcelFile() {
  // Main 시트 데이터 생성 (한국어 헤더 사용)
  const mainHeaders = [
    "호텔명",
    "배너이미지",
    "하이라이트",
    "설명",
    "위치",
    "전화번호",
    "이메일",
    "체크인시간",
    "체크아웃시간",
  ];

  const mainData = [
    mainHeaders,
    [
      SAMPLE_DATA.main.title,
      SAMPLE_DATA.main.bannerImages.join(", "),
      SAMPLE_DATA.main.highlights.join(", "),
      SAMPLE_DATA.main.description || "",
      SAMPLE_DATA.main.location || "",
      SAMPLE_DATA.main.phoneNumber || "",
      SAMPLE_DATA.main.email || "",
      SAMPLE_DATA.main.checkInTime || "",
      SAMPLE_DATA.main.checkOutTime || "",
    ],
  ];

  // Rooms 시트 데이터 생성 (한국어 헤더 사용)
  const roomHeaders = ["객실ID", "객실명", "이미지", "어메니티", "가격", "수용인원", "침대타입", "객실크기", "설명"];

  const roomsData = [
    roomHeaders,
    ...SAMPLE_DATA.rooms.map((room) => [
      room.roomId,
      room.name,
      room.images.join(", "),
      room.amenities.join(", "),
      room.price,
      room.capacity || "",
      room.bedType || "",
      room.roomSize || "",
      room.description || "",
    ]),
  ];

  // 워크북 생성
  const wb = XLSX.utils.book_new();

  // Main 시트 생성
  const mainWs = XLSX.utils.aoa_to_sheet(mainData);

  // 컬럼 너비 설정
  mainWs["!cols"] = [
    { wch: 20 }, // title
    { wch: 50 }, // bannerImages
    { wch: 30 }, // highlights
    { wch: 40 }, // description
    { wch: 30 }, // location
    { wch: 15 }, // phoneNumber
    { wch: 25 }, // email
    { wch: 10 }, // checkInTime
    { wch: 10 }, // checkOutTime
  ];

  // Rooms 시트 생성
  const roomsWs = XLSX.utils.aoa_to_sheet(roomsData);

  // 컬럼 너비 설정
  roomsWs["!cols"] = [
    { wch: 10 }, // roomId
    { wch: 20 }, // name
    { wch: 50 }, // images
    { wch: 30 }, // amenities
    { wch: 12 }, // price
    { wch: 10 }, // capacity
    { wch: 15 }, // bedType
    { wch: 10 }, // roomSize
    { wch: 40 }, // description
  ];

  // 시트를 워크북에 추가
  XLSX.utils.book_append_sheet(wb, mainWs, "Main");
  XLSX.utils.book_append_sheet(wb, roomsWs, "Rooms");

  return wb;
}

// 샘플 파일 생성 및 저장
const outputPath = path.join(__dirname, "..", "public", "sample", "hotel-template.xlsx");
const wb = generateSampleExcelFile();

// 디렉토리가 없으면 생성
const dir = path.dirname(outputPath);
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}

// 파일 저장
XLSX.writeFile(wb, outputPath);

console.log(`✅ 샘플 Excel 파일이 생성되었습니다: ${outputPath}`);
