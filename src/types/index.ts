export type FormData = {
  // 1. 기본정보
  venueName: string;      // 풋살구장명
  courtName: string;      // 구장 이름 (면)
  address: string;        // 주소 (검색값)
  addressDetail: string;  // [추가] 상세 주소
  contact: string;
  website: string;        // [추가] 웹사이트/SNS
  email: string;
  openDate: string;
  parkingCount: string;
  transportType: 'subway' | 'bus';
  transportWalkTime: string;

  // 2. 경기장 시설
  pitchSizeX: string;
  pitchSizeY: string;
  foundation: string;     // [추가] 바닥 기초공사
  floorType: string;      // [추가] 바닥 형태
  grassMfr: string;       // [추가] 잔디 제조사
  grassId: string;        // [추가] 잔디 품번
  pileLength: string;
  shockPad: string;
  infill: string[];
  wearScore: string;
  flatness: string;       // [추가] 잔디 평탄성
  lineDistance: string;   // [추가] 라인 이격거리
  repairDate: string;     // [추가] 최신 보수이력

  // 3. 안전 시설
  lighting: string;
  lux: string;
  fence: string;
  fenceHeight: string;
  fenceType: string;
  goalSizeX: string;
  goalSizeY: string;
  goalFixed: string;      // [추가] 골대 고정여부
  goalPadding: string;
  fireKit: string;        // [추가] 소방/구급함
  aed: string;            // [추가] AED
  insurance: string;      // [추가] 시설배상책임보험

  // 4. 서비스 시설
  hourlyRate: string;
  reservationMethod: string[];
  dailyUsage: string;
  staff: string;          // [추가] 상주인력
  changingRoom: string;
  showerRoom: string;
  toilet: string;
  cctv: string;

  // 5. 사진
  photoClose: File | null;
  photoSide: File | null;
  photoFloor: File | null;
};

export type StepProps = {
  onNext: (data: Partial<FormData>) => void;
  onPrev: () => void;
  defaultValues: Partial<FormData>;
};
