export interface ProjectRole {
  description: string;
  contribution?: number;
}

export interface ProjectItem {
  id: string;
  index: string;
  period: string;
  duration: string;
  durationMonths: number;
  title: string;
  shortTitle: string;
  client: string;
  languages: string[];
  stack: string[];
  category: 'api' | 'auth' | 'platform' | 'renewal';
  categoryLabel: string;
  summary: string;
  featured: boolean;
  url?: string;
  highlightMetrics?: { label: string; value: string }[];
  roles: ProjectRole[];
}

export interface CapabilityItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  projectsRef: string;
}

export interface CareerPhase {
  period: string;
  step: string;
  title: string;
  description: string;
  keyMilestone: string;
  isDark?: boolean;
}

export interface FaqItem {
  id: string;
  index: string;
  question: string;
  answer: string;
}

export interface SkillGroup {
  id: string;
  index: string;
  label: string;
  enLabel: string;
  skills: string[];
  details: string[];
}

export const PROFILE_DATA = {
  nameKo: '서지효',
  nameEn: 'Seo Ji-hyo',
  birthDate: '1996.03.23',
  company: '블루웨이브 (Bluewave)',
  department: '개발 1팀',
  position: '대리',
  skillGrade: '중급',
  itExperience: '5년',
  totalCareerSpan: '2021.11.01 ~ 2026.10.31 (5년)',
  joinedDate: '2021.11.01',
  specialty: '백엔드 개발 (Backend Engineering)',
  certification: {
    name: '정보처리기사',
    acquiredDate: '2025.06.13',
  },
  coreLanguages: ['JAVA', 'JavaScript', 'SQL'],
  headline: 'Built For Scale, Engineered For Trust.',
  subheadline:
    '견고한 인증 보안부터 대규모 외부 API 연동, AOP 기반 로그 추적 체계까지. 비즈니스 핵심 백엔드를 끝까지 책임지는 5년차 백엔드 개발자 서지효입니다.',
};

export const CLIENT_PARTNERS = [
  { name: '호텔신라', en: 'THE SHILLA' },
  { name: '현대 오일뱅크', en: 'HYUNDAI OILBANK' },
  { name: '조선호텔앤리조트', en: 'JOSUN HOTELS' },
  { name: 'HL 만도', en: 'HL MANDO' },
  { name: '남양유업', en: 'NAMYANG' },
  { name: '캐플릭스', en: 'JEJUPASS' },
  { name: '인터파크 비즈마켓', en: 'BIZMARKET' },
  { name: '블루웨이브', en: 'BLUEWAVE' },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'si-delivery-leading',
    index: '01',
    title: 'SI Delivery & Project Leading',
    subtitle: '요구사항 분석 · 로직 설계 · 일정 조율',
    description:
      '약 5년간 다양한 SI 프로젝트의 요구사항 분석부터 로직 설계, API 연동, 일정 조율과 리딩까지 완수',
    highlights: ['Requirement Analysis', 'API Integration', 'Project Leading'],
    projectsRef: '다양한 SI 프로젝트 수행 및 리딩',
  },
  {
    id: 'domain-observability',
    index: '02',
    title: 'Domain Logic & Observability',
    subtitle: 'Java · Spring Boot · AOP & MDC',
    description:
      'Java · Spring Boot 기반 회원·포인트·CMS 구현과 AOP · MDC 공통 로그 추적 체계로 운영 효율 극대화',
    highlights: ['Spring Boot', 'Business Domain', 'AOP & MDC Logging'],
    projectsRef: '핵심 비즈니스 로직 & 공통 로그 체계',
  },
  {
    id: 'engineering-mindset',
    index: '03',
    title: 'Problem-Solving Engineering',
    subtitle: '데이터 정합성 · 유지보수성 · 확장성',
    description:
      '문제의 본질과 서비스 목적을 이해하며 데이터 정합성, 유지보수성, 확장성을 함께 고민하는 개발 지향',
    highlights: ['Data Integrity', 'Maintainability', 'Scalability'],
    projectsRef: '정합성 · 유지보수성 · 확장성 지향',
  },
];

export const CAREER_PHASES: CareerPhase[] = [
  {
    step: '01',
    period: '2021.11 ~ 2023.03',
    title: 'MSA 기반 커머스·예약 연동의 초석을 다지다',
    description:
      '블루웨이브 입사 후 제주패스 통합 브랜드 리뉴얼을 통해 JPA, Thymeleaf, MSA 및 JWT 환경을 실무로 익혔습니다. 이어 인터파크 비즈마켓 복지몰 ASP와 조선호텔 캐치테이블 식음 예약 연동을 주도(기여도 80~90%)하며 외부 API 정합성 역량을 확보했습니다.',
    keyMilestone: '제주패스 · 인터파크 복지몰 · 조선호텔 캐치테이블',
  },
  {
    step: '02',
    period: '2023.03 ~ 2024.05',
    title: '모빌리티 하이브리드 앱과 자사 멤버십 엔진 구축',
    description:
      'HL 만도 카믈리에와 현대 오일뱅크 EV&U APP을 통해 하이브리드 앱 로그인·PUSH 연동, PASS 본인인증, 파킹스루 카드 발급/검증 로직을 구현했습니다. 자사 BW_Membership에서는 제휴사 및 쿠폰 발급 관리를 100% 전담 개발했습니다.',
    keyMilestone: 'HL 만도 카믈리에 · BW_Membership · 현대 오일뱅크 EV&U',
  },
  {
    step: '03',
    period: '2024.06 ~ 2026.10',
    title: '엔터프라이즈 보안·로그 아키텍처와 대규모 리뉴얼 리딩',
    description:
      'BW_Cms와 신라호텔 기업사이트 리뉴얼(17개월)에서 Spring Security, AOP 기반 traceId 로그 추적 체계(90%), Cloudflare CDN 동영상 업로드(90%), 삼성카드 회원·카드 API(90%)를 구축하며 중급 백엔드 엔지니어로 도약했습니다. 남양유업 리뉴얼 핵심 로직은 100% 단독 구현했습니다.',
    keyMilestone: 'BW_Cms · 남양유업 · 신라호텔 · 정보처리기사 취득',
    isDark: true,
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'shilla-hotel',
    index: '09',
    period: '2025.05.19 ~ 2026.10.31',
    duration: '17개월',
    durationMonths: 17,
    title: '신라호텔 기업사이트 리뉴얼',
    shortTitle: 'Shilla Hotel Enterprise Renewal',
    client: '호텔신라',
    languages: ['JAVA', 'JavaScript', 'SQL'],
    stack: ['SpringBoot', 'SpringSecurity', 'JWT', 'AOP', 'Batch', 'Thymeleaf', 'Cloudflare CDN', '삼성카드 API', 'Google Maps API'],
    category: 'api',
    categoryLabel: '엔터프라이즈 · 외부 API',
    summary:
      '신라호텔 기업사이트 및 CMS 리뉴얼 프로젝트로, 관리자 콘텐츠 관리 기능과 고객용 객실 체크인·체크아웃 서비스를 개발했습니다. 백엔드 인증 및 공통 로그 추적 구조 구현부터 외부 시스템 연동, 서비스 운영을 위한 배치 처리까지 다양한 기능 개발을 담당했습니다.',
    featured: true,
    url: 'https://www.shillahotels.com/ko/shillahotels/hub/index.do',
    highlightMetrics: [
      { label: 'CLOUDFLARE CDN & 삼성카드 API', value: '80%' },
      { label: 'CMS JWT 인증 · AOP TRACEID 로그', value: '70%' },
      { label: '예약·만료 데이터 배치 & 지도 연동', value: '80%' },
      { label: 'CMS 컨텐츠 등록·수정·노출 관리', value: '60%' },
    ],
    roles: [
      { description: 'JWT 기반 CMS 회원가입·로그인 및 인증·인가 기능 구현' },
      { description: 'AOP 기반 TraceId 공통 로그 추적 체계 구현' },
      { description: 'CMS 콘텐츠 등록·수정 및 노출 관리 기능 개발' },
      { description: 'Cloudflare CDN 대용량 동영상 업로드 API 연동' },
      { description: '삼성카드 회원 확인·카드 가입·탈회 API 연동' },
      { description: '고객용 객실 모바일 체크인·체크아웃 및 현장 관리자용 대면 체크인 기능 개발' },
      { description: '체크인·체크아웃 알림 및 상태 변경, 기간 만료 데이터 정리 배치 개발' },
      { description: 'Google Maps API 기반 장소 검색 및 지도 마커 표시 기능 구현' },
    ],
  },
  {
    id: 'hyundai-evu',
    index: '06',
    period: '2023.10.16 ~ 2024.05.31',
    duration: '8개월',
    durationMonths: 8,
    title: '현대 오일뱅크 EV&U APP 개발',
    shortTitle: 'Hyundai Oilbank EV&U App',
    client: '현대 오일뱅크',
    languages: ['JAVA', 'JavaScript', 'SQL'],
    stack: ['SpringBoot', 'JWT', 'PASS 본인인증', '하이브리드 앱', 'Thymeleaf', '외부API(HDO, 파킹스루) 연동'],
    category: 'auth',
    categoryLabel: '모빌리티 앱 · 인증/보안',
    summary:
      '전기차 충전 및 모빌리티 서비스 앱 개발 프로젝트로, 회원가입·로그인 및 PASS 본인인증을 비롯한 사용자 인증 기능과 모바일 앱 연동을 담당했습니다. 쿠폰 등록·발급 관리 기능을 개발하고, 외부 파킹스루 API를 연동하여 카드번호 발급 및 검증 기능을 구현했습니다.',
    featured: true,
    highlightMetrics: [
      { label: '쿠폰 등록 및 발급 관리', value: '90%' },
      { label: 'PASS 본인인증 & JWT 인증', value: '80%' },
      { label: '파킹스루 카드 발급·검증 API', value: '80%' },
      { label: '하이브리드 앱 로그인·PUSH 연동', value: '80%' },
    ],
    roles: [
      { description: 'Java, Spring Boot 기반 서비스 로직 및 REST API 개발' },
      { description: 'JWT 기반 회원가입·로그인 및 인증·인가 기능 구현' },
      { description: 'PASS 본인인증 기능 연동' },
      { description: '모바일 앱 로그인 인증 및 PUSH 알림 연동' },
      { description: '쿠폰 등록·발급 및 관리 기능 개발' },
      { description: '파킹스루 외부 API 연동을 통한 카드번호 발급 및 검증 기능 개발' },
    ],
  },
  {
    id: 'bw-cms',
    index: '07',
    period: '2024.06.17 ~ 2025.04.30',
    duration: '11개월',
    durationMonths: 11,
    title: 'BW_Cms',
    shortTitle: 'BW Enterprise CMS Platform',
    client: '자사 (내부 서비스)',
    languages: ['JAVA', 'JavaScript', 'SQL'],
    stack: ['SpringBoot', 'SpringSecurity', 'JWT', 'AOP', 'Thymeleaf', 'CMS'],
    category: 'platform',
    categoryLabel: '자사 공통 플랫폼 · CMS',
    summary:
      '자사 공통 플랫폼 및 CMS 개발 프로젝트로, 관리자 서비스의 회원 인증·인가와 콘텐츠 관리 기능을 개발했습니다. JWT 기반 인증 구조와 AOP 기반 공통 로그 추적 체계를 구현하고, CMS 콘텐츠 관리 기능을 담당했습니다.',
    featured: true,
    highlightMetrics: [
      { label: 'AOP TRACEID 로그 추적 체계', value: '90%' },
      { label: 'JWT 회원가입 및 로그인 인증', value: '80%' },
      { label: 'CMS 컨텐츠 등록·수정·노출 관리', value: '60%' },
      { label: '수행 기간 (자사 표준 플랫폼)', value: '11개월' },
    ],
    roles: [
      { description: 'Java, Spring Boot 기반 서비스 로직 및 REST API 개발' },
      { description: 'JWT 기반 CMS 회원가입·로그인 및 인증·인가 기능 구현' },
      { description: 'AOP 기반 TraceId 공통 로그 추적 체계 구현' },
      { description: 'CMS 콘텐츠 등록·수정 및 노출 관리 기능 개발' },
    ],
  },
  {
    id: 'josun-catchtable',
    index: '03',
    period: '2022.08.18 ~ 2023.03.23',
    duration: '7개월',
    durationMonths: 7,
    title: '조선호텔앤리조트 캐치테이블 식음 예약 서비스 개발',
    shortTitle: 'Josun Hotels CatchTable Sync',
    client: '조선호텔앤리조트',
    languages: ['JAVA', 'JavaScript', 'SQL'],
    stack: ['CatchTable API'],
    category: 'api',
    categoryLabel: '호스피탈리티 · 외부 API',
    summary:
      '조선호텔앤리조트 식음 업장의 온라인 예약 서비스 개발 프로젝트로, 캐치테이블 API를 활용한 업장·메뉴 정보 조회 및 예약 연동 기능을 담당했습니다. 예약 처리와 테이블 임시 선점·해제 기능을 구현하고, 휴대폰 본인인증 등 고객 예약 과정에 필요한 주요 기능을 개발했습니다.',
    featured: true,
    url: 'https://www.josunhotel.com/resve/dining/step0.do',
    highlightMetrics: [
      { label: '등록업장·메뉴 조회 API 연동', value: '90%' },
      { label: '예약 헬스체크 API 연동', value: '90%' },
      { label: '캐치테이블 예약 API 연동', value: '80%' },
      { label: '수행 기간', value: '7개월' },
    ],
    roles: [
      { description: '캐치테이블 등록 업장 및 메뉴 조회 API 연동' },
      { description: '캐치테이블 예약 헬스체크 API 연동' },
      { description: '캐치테이블 예약 API 연동 및 예약 처리 기능 개발' },
      { description: '예약 시간 기반 테이블 임시 선점 및 제한 시간 만료에 따른 선점 해제 기능 개발' },
      { description: '휴대폰 인증번호 발송 및 검증 기능 개발' },
    ],
  },
  {
    id: 'namyang-renewal',
    index: '08',
    period: '2024.12.10 ~ 2025.03.10',
    duration: '4개월',
    durationMonths: 4,
    title: '남양유업 기업사이트 리뉴얼',
    shortTitle: 'Namyang Corporate Renewal',
    client: '남양유업',
    languages: ['JAVA', 'JavaScript', 'SQL'],
    stack: ['SpringBoot', 'JWT'],
    category: 'renewal',
    categoryLabel: '기업사이트 리뉴얼',
    summary:
      '남양유업 기업사이트 리뉴얼 프로젝트로, 프로그램 신청 관련 비즈니스 로직과 상품 콘텐츠 페이지 개발을 담당했습니다.',
    featured: false,
    url: 'https://company.namyangi.com/ko/main',
    roles: [
      { description: '프로그램 신청 관련 비즈니스 로직 구현' },
      { description: '상품 콘텐츠 페이지 개발' },
    ],
  },
  {
    id: 'bw-membership',
    index: '05',
    period: '2023.07.01 ~ 2023.09.29',
    duration: '3개월',
    durationMonths: 3,
    title: 'BW_Membership',
    shortTitle: 'BW Integrated Membership',
    client: '자사 (내부 서비스)',
    languages: ['JAVA', 'JavaScript', 'SQL'],
    stack: ['SpringBoot', 'Vue.js', 'JWT', 'API', 'Interceptor', 'Batch'],
    category: 'platform',
    categoryLabel: '자사 플랫폼 · 배치/인터셉터',
    summary:
      '자사 플랫폼의 회원 및 제휴사 관리 서비스 개발 프로젝트로, JWT 기반 회원 인증과 제휴사·쿠폰 관리 기능을 개발했습니다. 휴면회원 관리 배치와 Vue.js 기반 프론트엔드의 REST API 연동을 담당했습니다.',
    featured: false,
    roles: [
      { description: 'JWT 기반 회원가입·로그인 및 인증·인가 기능 구현' },
      { description: '제휴사 등록 및 관리 기능 개발' },
      { description: '쿠폰 등록·발급 및 관리 기능 개발' },
      { description: '휴면회원 관리 배치 개발' },
      { description: 'Vue.js 기반 프론트엔드와 REST API 연동 개발' },
    ],
  },
  {
    id: 'hl-mando-camellier',
    index: '04',
    period: '2023.03.01 ~ 2023.07.07',
    duration: '4개월',
    durationMonths: 4,
    title: 'HL만도 카믈리에 APP 개발',
    shortTitle: 'HL Mando Camellier App',
    client: 'HL 만도',
    languages: ['JAVA', 'JavaScript', 'SQL'],
    stack: ['SpringBoot', 'Vue.js', '하이브리드 앱', 'JWT', 'AWS S3', 'CustomAxios', 'Swagger'],
    category: 'auth',
    categoryLabel: '하이브리드 앱 · 인증',
    summary:
      '차량 스캔 및 이미지 이력 관리 앱 개발 프로젝트로, 팀 리더로서 개발 업무 및 일정을 조율하고 Java·Spring Boot 기반 백엔드 API와 Vue.js 기반 프론트엔드 개발을 담당했습니다. 프로젝트 진행 과정에서 Vue.js를 자기주도적으로 학습하고 실제 화면 개발에 적용했으며, 회원 인증 및 모바일 앱 연동 등 주요 서비스 기능을 구현했습니다.',
    featured: false,
    roles: [
      { description: '프로젝트 팀 리더로 개발 일정 및 업무 조율' },
      { description: 'Java, Spring Boot 기반 서비스 로직 및 REST API 개발' },
      { description: 'JWT 기반 회원가입·로그인 및 사용자 인증·인가 기능 구현' },
      { description: 'Cookie 및 Vue Store를 활용한 인증 상태 관리' },
      { description: '하이브리드 앱 환경의 로그인 인증 및 PUSH 알림 연동' },
      { description: 'AWS S3 이미지 URL 연동 및 이미지 유형별 분류·조회 기능 구현' },
      { description: 'Vue.js 기반 사용자 인터페이스 개발' },
      { description: 'CustomAxios 기반 공통 REST API 통신 모듈 개발' },
      { description: 'Swagger 설정 수정 및 REST API 명세 작성·관리' },
    ],
  },
  {
    id: 'interpark-bizmarket',
    index: '02',
    period: '2022.06.29 ~ 2022.08.12',
    duration: '2개월',
    durationMonths: 2,
    title: '인터파크 비즈마켓 복지몰 ASP 연동 개발',
    shortTitle: 'Interpark Bizmarket ASP Sync',
    client: '캐플릭스',
    languages: ['Java', 'JavaScript'],
    stack: ['인터파크 비즈마켓 API'],
    category: 'api',
    categoryLabel: '커머스 · 외부 API',
    summary:
      '기업 복지몰과의 시스템 연동 프로젝트로, 인터파크 비즈마켓 API를 활용한 기업 회원 인증 및 복지 포인트 사용 기능을 개발했습니다. 기업 회원 로그인 연동부터 포인트 사용까지 복지몰 서비스 이용에 필요한 연동 로직을 구현했습니다.',
    featured: false,
    roles: [
      { description: '인터파크 비즈마켓 기업 회원 로그인 API 연동 및 인증 처리 로직 개발' },
      { description: '인터파크 복지몰 포인트 사용 API 연동 및 포인트 사용 처리 로직 개발' },
    ],
  },
  {
    id: 'jejupass-renewal',
    index: '01',
    period: '2021.11.15 ~ 2022.07.31',
    duration: '9개월',
    durationMonths: 9,
    title: '제주패스 통합 브랜드 리뉴얼',
    shortTitle: 'Jejupass Brand Renewal',
    client: '캐플릭스',
    languages: ['Java', 'JavaScript'],
    stack: ['JPA', 'Thymeleaf', 'MSA', 'JWT'],
    category: 'renewal',
    categoryLabel: 'MSA · 브랜드 리뉴얼',
    summary:
      '제주패스 통합 브랜드 리뉴얼 프로젝트로, 회원가입·본인인증을 비롯한 사용자 인증 기능과 카페패스·포인트·쿠폰 관련 서비스를 개발했습니다. 쿠키 기반 사용자 행동 추적 및 맞춤형 콘텐츠 노출 기능을 구현하고, 관리자 메뉴·상품·쿠폰 관리 기능을 담당했습니다.',
    featured: false,
    url: 'https://www.jejupass.com/web',
    roles: [
      { description: '사용자 회원가입 및 본인인증 기능 개발' },
      { description: '브라우저 쿠키 기반 사용자 행동 추적 및 맞춤형 콘텐츠 노출 기능 구현' },
      { description: '카페패스·포인트·쿠폰 관련 사용자 화면 및 기능 개발' },
      { description: '관리자 메뉴·상품·쿠폰 관리 CRUD 기능 개발' },
    ],
  },
];

export const TECH_MATRIX_COLUMNS = [
  {
    title: 'Backend & Architecture',
    subtitle: '핵심 서버 및 데이터 설계',
    isDark: false,
    items: [
      'Java / Spring Boot 기반 안정적 서버 아키텍처 구축',
      'Spring Security + JWT 토큰 기반 무상태 인증 설계',
      'JPA(ORM) 및 SQL을 활용한 도메인 데이터 모델링',
      'AOP 기반 traceId 전역 요청 로그 추적 체계 구축',
      'Spring Batch 기반 휴면회원 스케줄링 및 대용량 처리',
      '마이크로서비스 아키텍처(MSA) 환경 실무 개발 경험',
    ],
  },
  {
    title: 'External API & Platform',
    subtitle: '이기종 시스템 및 클라우드 연동',
    isDark: false,
    items: [
      '삼성카드 API 연동 (회원 확인, 카드 가입 및 탈회)',
      'Cloudflare CDN 동영상 업로드 API 파이프라인 연동',
      '캐치테이블 업장·메뉴 조회 및 실시간 식음 예약 연동',
      '현대 오일뱅크 HDO · 파킹스루 카드 발급/검증 API',
      '인터파크 비즈마켓 복지몰 ASP 기업 로그인·포인트 연동',
      'PASS 본인인증 및 하이브리드 앱 PUSH 연동 구현',
    ],
  },
  {
    title: 'Delivery & Engineering Rigor',
    subtitle: '풀사이클 협업 및 검증된 전문성',
    isDark: true,
    items: [
      '블루웨이브 개발 1팀 대리 (5년 재직 · 중급 기술등급)',
      '정보처리기사 국가기술자격 보유 (2025.06.13 취득)',
      'Thymeleaf SSR & Vue.js 프론트엔드 REST API 협업',
      '쿠폰·제휴사·프로그램 신청 등 핵심 도메인 100% 전담',
      '브라우저 쿠키 기반 사용자 행동 추적 및 맞춤 콘텐츠 노출',
      'AWS 차량 스캔 이미지 분석 연계 서비스 백엔드 구축',
    ],
  },
];

export const KEY_METRICS = [
  { value: '5년', label: 'BLUEWAVE BACKEND CAREER (2021.11 ~ 2026.10)' },
  { value: '9건', label: 'ENTERPRISE & IN-HOUSE PROJECTS DELIVERED' },
  { value: '90%', label: 'EXTERNAL API & AOP LOGGING CONTRIBUTION' },
  { value: '100%', label: 'COUPON, PARTNER & CORE MODULE OWNERSHIP' },
];

export const ENGINEERING_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    index: '01',
    question: 'AOP 기반 traceId 로그 추적 체계는 어떤 문제를 해결하기 위해 구축했나요?',
    answer:
      'BW_Cms와 신라호텔 기업사이트 리뉴얼 프로젝트에서 다수의 API 요청과 외부 연동 호출이 동시에 발생할 때, 특정 사용자 요청의 전체 흐름을 단일 식별자로 추적하기 위해 도입했습니다. Spring AOP와 MDC(Mapped Diagnostic Context)를 연계하여 진입점부터 서비스·외부 API 호출까지 일관된 traceId를 남겨 장애 원인 파악 시간을 획기적으로 단축했습니다.',
  },
  {
    id: 'faq-2',
    index: '02',
    question: '다양한 외부 API(삼성카드, 캐치테이블, 파킹스루, 인터파크 등) 연동 시 중점을 두는 부분은 무엇인가요?',
    answer:
      '외부 시스템 장애가 자사 서비스 전체 장애로 전파되지 않도록 명확한 요청/응답 규격 검증, 타임아웃 및 예외 처리, 트랜잭션 경계 분리에 집중합니다. 특히 삼성카드 가입/탈회나 복지몰 포인트 사용, 파킹스루 카드 검증처럼 금전·회원 정합성이 중요한 로직에서는 상태 검증과 로깅을 이중화하여 데이터 불일치를 방지합니다.',
  },
  {
    id: 'faq-3',
    index: '03',
    question: '인증 보안 아키텍처(JWT, Spring Security, PASS 본인인증) 경험은 어떻게 축적되었나요?',
    answer:
      '제주패스의 MSA 환경 인증을 시작으로 HL 만도 카믈리에, BW_Membership, 현대 오일뱅크 EV&U, BW_Cms, 신라호텔까지 총 6개 이상의 핵심 프로젝트에서 JWT 기반 회원가입·로그인과 Spring Security 보안 구성을 직접 구현(기여도 80%)했습니다. 하이브리드 앱 PUSH 토큰 연계와 PASS 본인인증 실명 확인 플로우까지 폭넓게 다뤘습니다.',
  },
  {
    id: 'faq-4',
    index: '04',
    question: '프론트엔드(Vue.js, Thymeleaf) 및 모바일 앱 팀과는 어떻게 협업하나요?',
    answer:
      '백엔드 REST API 설계 단계에서부터 화면 요구사항과 하이브리드 앱 네이티브 브릿지 스펙을 명확히 정의합니다. Vue.js 기반 SPA(카믈리에, BW_Membership)와의 비동기 REST 통신뿐만 아니라, Thymeleaf 기반 SSR 화면(제주패스, EV&U, BW_Cms, 신라호텔) 직접 구현 경험이 있어 프론트엔드 관점의 데이터 구조를 깊이 이해하고 있습니다.',
  },
  {
    id: 'faq-5',
    index: '05',
    question: '신라호텔(17개월)과 같은 장기 엔터프라이즈 프로젝트에서의 강점은 무엇인가요?',
    answer:
      '장기 프로젝트에서는 초기 아키텍처의 일관성과 유지보수성이 가장 중요합니다. 자사 BW_Cms에서 검증한 Spring Security, AOP traceId 로그 체계, CMS 노출 관리 구조를 신라호텔 환경에 맞게 고도화했고, Cloudflare CDN 동영상 API 및 삼성카드 API 연동을 90% 기여도로 안정적으로 완수했습니다.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'language',
    index: '01',
    label: '언어',
    enLabel: '01. LANGUAGE',
    skills: ['Java', 'JavaScript', 'SQL'],
    details: [],
  },
  {
    id: 'backend',
    index: '02',
    label: '백엔드',
    enLabel: '02. BACKEND',
    skills: ['Spring Boot', 'Spring Security', 'JPA', 'JWT', 'AOP', 'WebClient'],
    details: [],
  },
  {
    id: 'database',
    index: '03',
    label: 'DB / 캐시',
    enLabel: '03. DATABASE & CACHE',
    skills: ['MySQL', 'Oracle', 'MariaDB', 'Microsoft SQL Server'],
    details: [],
  },
  {
    id: 'frontend',
    index: '04',
    label: '프론트엔드',
    enLabel: '04. FRONTEND',
    skills: ['JSP', 'jQuery', 'HTML', 'CSS', 'Thymeleaf', 'Vue.js'],
    details: [],
  },
  {
    id: 'vcs',
    index: '05',
    label: '형상관리 · CI/CD',
    enLabel: '05. VERSION CONTROL & CI/CD',
    skills: ['Git', 'GitHub', 'SVN', 'Jenkins'],
    details: [],
  },
  {
    id: 'additional',
    index: '06',
    label: '기타 기술',
    enLabel: '06. ADDITIONAL SKILLS',
    skills: ['Redis', 'React'],
    details: [
      'Redis 개인 학습 및 캐싱 구조 이해',
      'React 개인 학습 및 기존 화면 수정 경험',
    ],
  },
];

