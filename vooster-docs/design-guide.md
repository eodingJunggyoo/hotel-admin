# 호텔 공홈 빌더 Design Guide

## 1. 전체적인 무드 (Overall Mood)

호텔 공홈 빌더는 **신뢰감과 전문성**을 기반으로 한 디자인 무드를 추구합니다. 여행사 콘텐츠 담당자가 안정감을 느끼며 호텔 브랜드의 고급스러운 이미지를 유지할 수 있도록 차분하고 정돈된 느낌을 제공합니다. 

핵심 키워드:
- **신뢰할 수 있는 (Trustworthy)**: 기업 고객이 안심하고 사용할 수 있는 안정적인 인터페이스
- **전문적인 (Professional)**: 호텔 브랜드의 프리미엄 이미지를 반영하는 세련된 디자인
- **효율적인 (Efficient)**: 1일 내 사이트 개설이라는 목표에 맞는 직관적이고 빠른 UX

두 가지 템플릿 무드:
- **Signature**: 품격 있고 전통적인 호텔의 클래식한 감성
- **Modern**: 깔끔하고 모던한 컨템포러리 호텔의 현대적 감성

## 2. 참조 서비스 (Reference Service)

- **Name**: Hilton.com
- **Description**: 글로벌 프리미엄 호텔 체인의 공식 웹사이트로, 깔끔하고 모던한 인터페이스를 제공
- **Design Mood**: 신뢰감 있는 네이비 컬러와 산뜻한 블루 포인트를 활용한 현대적 프로페셔널 무드
- **Primary Color**: #0C1F3F (Deep Navy)
- **Secondary Color**: #0077FF (Light Blue)

## 3. 색상 & 그라데이션 (Color & Gradient)

### 기본 컬러 팔레트
- **Primary Color**: #0C1F3F (Deep Navy) - 신뢰감과 안정감을 주는 메인 컬러
- **Secondary Color**: #0077FF (Light Blue) - 포인트 컬러, 링크 및 액션 버튼에 활용
- **Background**: #F5F7FA - 전체 배경색
- **Border/Divider**: #E1E5EB - 구분선 및 카드 테두리
- **Text Secondary**: #A3ADB8 - 보조 텍스트

### 상태별 컬러
- **Success**: #3AB795 - 성공 메시지, 완료 상태
- **Error**: #E94141 - 오류 메시지, 경고 상태
- **Warning**: #FFB547 - 주의 메시지, 대기 상태

### 무드
- **톤**: Cool tone (차가운 톤)
- **채도**: Low-medium saturation (낮은-중간 채도)

### 컬러 사용법
1. **Primary Color (#0C1F3F)**: 헤더, 주요 버튼, 브랜딩 요소
2. **Secondary Color (#0077FF)**: CTA 버튼, 링크, 포커스 상태
3. **Neutral Colors**: 배경, 텍스트, 구분 요소
4. **Status Colors**: 피드백 메시지, 상태 표시

## 4. 타이포그래피 & 폰트 (Typography & Font)

### 폰트 패밀리
- **Main Font**: Pretendard (한국어 최적화, 가독성 우수)

### 타이포그래피 스케일
- **Heading 1**: Pretendard Bold, 24px, Weight 700 - 페이지 제목
- **Heading 2**: Pretendard Bold, 20px, Weight 700 - 섹션 제목
- **Heading 3**: Pretendard Bold, 16px, Weight 700 - 서브 섹션 제목
- **Body**: Pretendard Regular, 14px, Weight 400, Line-height 1.6 - 본문 텍스트
- **Caption**: Pretendard Regular, 12px, Weight 400 - 캡션, 라벨

### 텍스트 컬러
- **Primary Text**: #0C1F3F - 제목, 중요 텍스트
- **Secondary Text**: #A3ADB8 - 보조 설명, 캡션
- **Link Text**: #0077FF - 링크, 액션 텍스트

## 5. 레이아웃 & 구조 (Layout & Structure)

### 전체 레이아웃 구조
- **Two-Column Layout**: 왼쪽 패널 + 오른쪽 메인 영역
- **Topbar**: 고정 상단바 (높이 64px)
- **Left Panel**: 고정 사이드바 (너비 280px)
- **Main Content**: 가변 너비 메인 콘텐츠 영역

### 그리드 시스템
- **Desktop**: 최소 1280px 기준
- **Container Max-width**: 1440px
- **Grid Columns**: 12 column grid system
- **Gutter**: 24px
- **Margin**: 좌우 각 32px

### 간격 시스템
- **Spacing Scale**: 4px 기준 (4, 8, 12, 16, 20, 24, 32, 40, 48, 64px)
- **Section Spacing**: 48px
- **Component Spacing**: 24px
- **Element Spacing**: 16px

### 반응형 브레이크포인트
- **Desktop**: 1280px 이상
- **Tablet**: 1024px (Left Panel을 Drawer로 변경)
- **Mobile**: 768px 이하 (현재 MVP 범위 외)

## 6. 비주얼 스타일 (Visual Style)

### 아이콘 스타일
- **Icon Library**: lucide-react 1.0
- **Style**: Outline 스타일 유지
- **Stroke Width**: 2px
- **Size**: 16px, 20px, 24px (용도에 따라 선택)

### 이미지 스타일
- **Border Radius**: 8px (카드 내 이미지)
- **Aspect Ratio**: 16:9 (호텔 메인 이미지), 4:3 (객실 이미지)
- **Placeholder**: 그레이 배경 + 아이콘

### 일러스트레이션
- **Style**: 미니멀하고 라인 기반
- **Color**: Primary 및 Secondary 컬러 활용
- **Usage**: 빈 상태, 온보딩, 에러 페이지

### 그림자 & 깊이
- **Card Shadow**: 0 1px 3px rgba(0, 0, 0, 0.1)
- **Hover Shadow**: 0 4px 12px rgba(0, 0, 0, 0.15)
- **Focus Shadow**: 0 0 0 2px #0077FF (포커스 링)

## 7. UX 가이드 (UX Guide)

### 타겟 사용자 대응 전략
**Both Experts & Beginners 지원**

### 전문가 사용자를 위한 기능
1. **키보드 단축키**
   - 저장: ⌘+S (Ctrl+S)
   - 미리보기 전환: ⌘+P (Ctrl+P)
   - 실행 취소: ⌘+Z (Ctrl+Z)

2. **고급 기능**
   - Excel 드래그&드롭 즉시 매핑
   - 실시간 결과 창
   - 벌크 편집 기능

### 초보자 사용자를 위한 기능
1. **온보딩 시스템**
   - 3단계 튜토리얼 (호텔 생성 → 콘텐츠 입력 → 배포)
   - 템플릿 소개 및 선택 가이드

2. **도움말 시스템**
   - 각 폼 필드에 인라인 도움말
   - 예시 이미지 및 샘플 데이터 제공
   - '배포 전 체크리스트' 모달

3. **피드백 시스템**
   - 실시간 유효성 검사
   - 명확한 오류 메시지
   - 성공 상태 표시

### 핵심 UX 원칙
1. **즉시성**: 실시간 프리뷰로 변경사항 즉시 확인
2. **예측 가능성**: 일관된 인터랙션 패턴
3. **복구 가능성**: 실행 취소 및 변경 내역 관리
4. **투명성**: 진행 상태 및 로딩 표시

## 8. UI 컴포넌트 가이드 (UI Component Guide)

### 버튼 (Buttons)
**Primary Button**
- Background: #0C1F3F
- Text: White
- Border-radius: 4px
- Height: 40px
- Padding: 12px 24px
- Hover: 더 진한 Navy (#081529)

**Secondary Button**
- Background: Transparent
- Border: 1px solid #0C1F3F
- Text: #0C1F3F
- Border-radius: 4px
- Height: 40px
- Padding: 12px 24px
- Hover: Background #F5F7FA

**Ghost Button**
- Background: Transparent
- Text: #0077FF
- No border
- Height: 40px
- Padding: 12px 16px
- Hover: Background #F0F8FF

### 입력 필드 (Input Fields)
**Text Input**
- Height: 40px
- Border: 1px solid #E1E5EB
- Border-radius: 8px
- Padding: 12px 16px
- Focus: Border #0077FF, Shadow 0 0 0 2px rgba(0, 119, 255, 0.2)

**Textarea**
- Min-height: 80px
- Border: 1px solid #E1E5EB
- Border-radius: 8px
- Padding: 12px 16px
- Resize: vertical

**Select Dropdown**
- Height: 40px
- Border: 1px solid #E1E5EB
- Border-radius: 8px
- Arrow Icon: lucide-react chevron-down

### 카드 (Cards)
**Standard Card**
- Background: White
- Border: 1px solid #E1E5EB
- Border-radius: 8px
- Padding: 24px
- Shadow: 0 1px 3px rgba(0, 0, 0, 0.1)

**Hover Card**
- Hover Shadow: 0 4px 12px rgba(0, 0, 0, 0.15)
- Transition: all 0.2s ease

### 네비게이션 (Navigation)
**Topbar**
- Height: 64px
- Background: White
- Border-bottom: 1px solid #E1E5EB
- Padding: 0 32px

**Left Panel**
- Width: 280px
- Background: #F5F7FA
- Border-right: 1px solid #E1E5EB
- Padding: 24px 0

**Tab Navigation**
- Active Tab: Background #0077FF, Text White
- Inactive Tab: Background Transparent, Text #A3ADB8
- Border-radius: 4px
- Padding: 8px 16px

### 피드백 컴포넌트 (Feedback Components)
**Toast Notification**
- Border-radius: 8px
- Padding: 16px 20px
- Success: Background #E8F5E8, Border #3AB795
- Error: Background #FFF2F2, Border #E94141
- Warning: Background #FFF8E1, Border #FFB547

**Progress Bar**
- Height: 4px
- Background: #E1E5EB
- Fill: #0077FF
- Border-radius: 2px

**Loading Spinner**
- Size: 20px, 32px, 48px
- Color: #0077FF
- Animation: spin 1s linear infinite

### 애니메이션 (Animations)
**페이지 전환**
- Fade-in: 120ms ease-in-out
- Slide: 200ms ease-out

**실시간 프리뷰 하이라이트**
- Yellow flash: #FFE066, 400ms ease-out
- 변경된 영역 강조

**버튼 인터랙션**
- Hover: 150ms ease
- Active: 100ms ease

**모달/드롭다운**
- Scale-in: 200ms ease-out
- Fade backdrop: 150ms ease