/**
 * 생성된 엑셀 파일의 내용을 확인하는 스크립트
 */

import * as XLSX from "xlsx";
import * as fs from "fs";
import * as path from "path";

const filePath = path.join(__dirname, "../public/sample/hotel-sample-new.xlsx");

console.log(`파일 읽기: ${filePath}\n`);

const buffer = fs.readFileSync(filePath);
const workbook = XLSX.read(buffer, { type: "buffer" });

console.log("시트 목록:", workbook.SheetNames);
console.log("=".repeat(80));

const sheetName = workbook.SheetNames[0];
const sheet = workbook.Sheets[sheetName];

// 시트를 JSON으로 변환
const rows = XLSX.utils.sheet_to_json(sheet, { defval: "", raw: false });

console.log(`\n총 ${rows.length}개 행\n`);
console.log("처음 10개 행:");
console.log("=".repeat(80));

rows.slice(0, 20).forEach((row: any, index) => {
  console.log(`\n행 ${index + 1}:`);
  console.log(`  Page: "${row.Page || ""}"`);
  console.log(`  Section: "${row.Section || ""}"`);
  console.log(`  항목: "${row["항목"] || row["필요사항"] || ""}"`);
  console.log(`  내용: "${row["내용"] || ""}"`);
});

console.log("\n" + "=".repeat(80));
console.log("\n컬럼명 확인:");
const firstRow = rows[0] as any;
console.log(Object.keys(firstRow));
