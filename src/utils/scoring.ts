import { FormData } from '../types';

export const calculateScore = (data: FormData) => {
  // === 1. 기본정보 (10점) ===
  let basicScore = 5;
  if (parseInt(data.parkingCount || '0') >= 10) basicScore += 5;

  // === 2. 경기장 시설 (30점) ===
  let facilityScore = 10;
  if (data.shockPad === '설치') facilityScore += 10;
  if (data.infill?.includes('고무칩') || data.infill?.includes('코르크')) facilityScore += 5;
  if (parseInt(data.wearScore || '0') >= 80) facilityScore += 5;

  // === 3. 안전 시설 (30점) ===
  let safetyScore = 5;
  if (data.lighting === '유') safetyScore += 5;
  if (data.fence === '유') safetyScore += 10;
  if (data.goalPadding === '설치') safetyScore += 5;
  if (data.aed === '유') safetyScore += 5;

  // === 4. 서비스 (10점) ===
  let serviceScore = 2;
  if (data.changingRoom === '유') serviceScore += 3;
  if (data.showerRoom === '유') serviceScore += 3;
  if (parseInt(data.dailyUsage || '0') >= 6) serviceScore += 2;

  // === 5. 사진 (20점) ===
  let photoScore = 18;

  const totalScore = Math.min(100, basicScore + facilityScore + safetyScore + serviceScore + photoScore);

  // 등급 환산
  const getGradeChar = (score: number, max: number) => {
    const ratio = score / max;
    if (ratio >= 0.9) return 'A';
    if (ratio >= 0.8) return 'B';
    if (ratio >= 0.6) return 'C';
    if (ratio >= 0.4) return 'D';
    return 'F';
  };

  let grade = 'F';
  if (totalScore >= 95) grade = 'A+';
  else if (totalScore >= 90) grade = 'A';
  else if (totalScore >= 80) grade = 'B';
  else if (totalScore >= 70) grade = 'C';
  else if (totalScore >= 60) grade = 'D';

  // === [수정됨] AI 솔루션 (무조건 3개 채우기) ===
  const feedbackList = [];

  // 1. 우선순위: 취약점 지적
  if (safetyScore < 25) feedbackList.push("안전 등급 상향을 위해 펜스 보강 및 AED 비치가 필수적입니다.");
  if (facilityScore < 25) feedbackList.push("부상 방지를 위해 바닥 충격패드 보강과 충진재 점검이 시급합니다.");
  if (serviceScore < 8) feedbackList.push("이용객 편의를 위해 샤워실 및 탈의실 환경 개선을 권장합니다.");
  
  // 2. 차순위: 개선 제안 (자리가 남으면 추가)
  if (feedbackList.length < 3) {
    feedbackList.push("야간 경기 활성화를 위해 조명 조도를 정기적으로 점검하세요.");
  }
  if (feedbackList.length < 3) {
    feedbackList.push("잔디 마모도가 심한 골대 앞 구역은 부분 보수를 통해 수명을 늘릴 수 있습니다.");
  }
  if (feedbackList.length < 3) {
    feedbackList.push("정기적인 시설 자가진단을 통해 최상의 구장 컨디션을 유지하세요.");
  }

  // 딱 3개만 자르기
  const finalFeedback = feedbackList.slice(0, 3);

  return {
    totalScore,
    grade,
    chartData: [
      { subject: '기본정보', A: (basicScore / 10) * 100, fullMark: 10, grade: getGradeChar(basicScore, 10) },
      { subject: '경기장', A: (facilityScore / 30) * 100, fullMark: 30, grade: getGradeChar(facilityScore, 30) },
      { subject: '안전', A: (safetyScore / 30) * 100, fullMark: 30, grade: getGradeChar(safetyScore, 30) },
      { subject: '서비스', A: (serviceScore / 10) * 100, fullMark: 10, grade: getGradeChar(serviceScore, 10) },
      { subject: '마모도', A: (photoScore / 20) * 100, fullMark: 20, grade: getGradeChar(photoScore, 20) },
    ],
    feedback: finalFeedback,
  };
};
