/**
 * 엑셀 파싱 테스트 스크립트
 * 새로운 계층형 구조의 샘플 파일을 생성하고 파싱 테스트
 */

import { generateSampleExcel, generateTemplateExcel } from "../src/lib/excel-template";
import { parseHierarchicalExcel } from "../src/lib/excel-parser-hierarchical";
import * as fs from "fs";
import * as path from "path";

async function testExcelParsing() {
  console.log("=".repeat(60));
  console.log("엑셀 파싱 테스트 시작");
  console.log("=".repeat(60));

  // 1. 샘플 파일 생성
  console.log("\n[1/4] 샘플 파일 생성 중...");
  const sampleBuffer = generateSampleExcel();
  const samplePath = path.join(__dirname, "../public/sample/hotel-sample.xlsx");

  // public/sample 디렉토리 생성
  const sampleDir = path.dirname(samplePath);
  if (!fs.existsSync(sampleDir)) {
    fs.mkdirSync(sampleDir, { recursive: true });
  }

  fs.writeFileSync(samplePath, sampleBuffer);
  console.log(`✅ 샘플 파일 생성 완료: ${samplePath}`);
  console.log(`   파일 크기: ${(sampleBuffer.length / 1024).toFixed(2)} KB`);

  // 2. 템플릿 파일 생성
  console.log("\n[2/4] 템플릿 파일 생성 중...");
  const templateBuffer = generateTemplateExcel();
  const templatePath = path.join(__dirname, "../public/sample/hotel-template.xlsx");
  fs.writeFileSync(templatePath, templateBuffer);
  console.log(`✅ 템플릿 파일 생성 완료: ${templatePath}`);
  console.log(`   파일 크기: ${(templateBuffer.length / 1024).toFixed(2)} KB`);

  // 3. 샘플 파일 파싱 테스트
  console.log("\n[3/4] 샘플 파일 파싱 테스트 중...");
  const parseResult = await parseHierarchicalExcel(sampleBuffer);

  if (parseResult.success && parseResult.data) {
    console.log("✅ 파싱 성공!");
    console.log("\n파싱 결과:");
    console.log("─".repeat(60));

    // 헤더
    console.log("\n📌 헤더:");
    console.log(`  로고 이미지: ${parseResult.data.header.logoImage || "(없음)"}`);

    // 배너
    console.log("\n📌 메인 배너:");
    console.log(`  이미지: ${parseResult.data.banner.image || "(없음)"}`);
    console.log(`  타이틀: ${parseResult.data.banner.title || "(없음)"}`);
    console.log(`  소개글: ${parseResult.data.banner.subtitle || "(없음)"}`);

    // 호텔 정보
    console.log("\n📌 호텔 정보:");
    console.log(`  이름: ${parseResult.data.hotelInfo.name}`);
    console.log(`  위치: ${parseResult.data.hotelInfo.location || "(없음)"}`);
    console.log(`  체크인: ${parseResult.data.hotelInfo.checkInTime || "(없음)"}`);
    console.log(`  체크아웃: ${parseResult.data.hotelInfo.checkOutTime || "(없음)"}`);
    console.log(`  전화번호: ${parseResult.data.hotelInfo.phoneNumber || "(없음)"}`);
    console.log(`  이메일: ${parseResult.data.hotelInfo.email || "(없음)"}`);
    console.log(`  갤러리 항목: ${parseResult.data.hotelInfo.gallery.length}개`);

    // 객실
    console.log("\n📌 객실 정보:");
    console.log(`  총 ${parseResult.data.rooms.length}개 객실`);
    parseResult.data.rooms.forEach((room, idx) => {
      console.log(`\n  ${idx + 1}. ${room.title || "(제목 없음)"}`);
      console.log(`     - 가격: ${room.price ? `${room.price.toLocaleString()}원` : "(없음)"}`);
      console.log(`     - 수용인원: ${room.capacity ? `${room.capacity}명` : "(없음)"}`);
      console.log(`     - 침대: ${room.bedType || "(없음)"}`);
      console.log(`     - 크기: ${room.roomSize ? `${room.roomSize}㎡` : "(없음)"}`);
    });

    // 시설
    console.log("\n📌 편의 시설:");
    console.log(`  총 ${parseResult.data.facilities.length}개 시설`);
    parseResult.data.facilities.forEach((facility, idx) => {
      console.log(`  ${idx + 1}. ${facility.name || "(이름 없음)"}`);
    });

    console.log("\n─".repeat(60));
  } else {
    console.log("❌ 파싱 실패!");
    console.log("\n에러 목록:");
    parseResult.errors.forEach((error, idx) => {
      console.log(`  ${idx + 1}. [${error.severity}] ${error.message}`);
      console.log(`     위치: 행 ${error.row}, ${error.field}`);
    });
  }

  // 4. 요약
  console.log("\n[4/4] 테스트 요약");
  console.log("─".repeat(60));
  console.log(`샘플 파일: ${samplePath}`);
  console.log(`템플릿 파일: ${templatePath}`);
  console.log(`파싱 성공 여부: ${parseResult.success ? "✅ 성공" : "❌ 실패"}`);
  console.log(`에러 개수: ${parseResult.errors.length}개`);

  console.log("\n" + "=".repeat(60));
  console.log("테스트 완료");
  console.log("=".repeat(60));

  // 브라우저에서 테스트할 수 있도록 안내
  console.log("\n\n📝 다음 단계:");
  console.log("1. 개발 서버가 실행 중인지 확인: http://localhost:3000");
  console.log("2. 샘플 다운로드: http://localhost:3000/api/download-template?type=sample");
  console.log("3. 템플릿 다운로드: http://localhost:3000/api/download-template?type=template");
  console.log("4. 에디터 페이지에서 다운로드한 파일 업로드 테스트");
  console.log("\n또는 생성된 파일 직접 사용:");
  console.log(`- ${samplePath}`);
  console.log(`- ${templatePath}`);
}

// 실행
testExcelParsing().catch((error) => {
  console.error("❌ 테스트 실패:", error);
  process.exit(1);
});
