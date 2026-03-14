import { useState } from 'react';
import { FormData } from '../types';
import { calculateScore } from '../utils/scoring';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from 'recharts';
import { X, Printer } from 'lucide-react';

// === 인증서 컴포넌트 (Final Sizing Adjustment) ===
const CertificatePage = ({ result, venueName, courtName, onClose }: { result: any, venueName: string, courtName: string, onClose: () => void }) => {
  const today = new Date().toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' });
  
  return (
    <div className="fixed inset-0 bg-black/90 flex items-center justify-center p-4 z-50 backdrop-blur-sm overflow-auto">
      {/* 폰트 로드 */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&family=Noto+Serif+KR:wght@400;500;700;900&display=swap');
        .font-script { font-family: 'Great Vibes', cursive; }
        .font-trust { font-family: 'Noto Serif KR', serif; }
      `}</style>

      {/* A4 가로형 (1123px x 794px) */}
      <div className="bg-[#FFFCF5] w-[1123px] h-[794px] shadow-2xl relative flex flex-col origin-center scale-[0.35] sm:scale-50 md:scale-65 lg:scale-75 xl:scale-90 transition-transform overflow-hidden font-trust text-[#1C1C1E]">
        
        {/* 닫기 버튼 */}
        <button onClick={onClose} className="absolute top-6 right-6 p-3 bg-gray-200 rounded-full text-black print:hidden hover:bg-gray-300 z-50"><X size={32}/></button>
        
        {/* === [배경] 테두리 === */}
        <div className="absolute inset-8 border-[10px] border-[#C5A059] z-0 pointer-events-none"></div>
        <div className="absolute inset-12 border-[2px] border-[#8B7355] z-0 pointer-events-none"></div>
        
        {/* === [배경] 워터마크 (2배 진하게: 0.04 -> 0.08) === */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.08] pointer-events-none z-0">
           <img src="/555.png" className="w-[600px]" alt="watermark"/>
        </div>

        {/* === [컨텐츠 레이어] === */}
        <div className="relative z-20 w-full h-full px-28 py-24 flex flex-col justify-between">
          
          {/* 1. 상단 헤더 영역 */}
          <div className="relative w-full text-center h-[150px] flex items-center justify-center">
             {/* 좌측 상단 로고 */}
             <div className="absolute -left-6 -top-4">
                <img src="/555.png" alt="Logo" className="h-16 object-contain" />
             </div>

             {/* 중앙 타이틀 (크기 60% 축소: text-6xl -> text-4xl) */}
             <div className="flex flex-col items-center pt-8">
                <p className="font-script text-5xl text-[#C5A059] mb-3">Certificate of Achievement</p>
                <h1 className="text-4xl font-black tracking-widest leading-snug whitespace-pre-line text-[#1C1C1E]">
                   K-풋살 그라운드 인증제 {'\n'}AI 자가진단 예비인증서
                </h1>
             </div>
          </div>

          {/* 2. 본문 텍스트 (위치 유지, 크기 90% 축소: text-2xl -> text-lg) */}
          <div className="text-center mt-20 mb-8">
            <p className="text-lg text-gray-700 leading-loose font-medium">
              귀하의 풋살구장은 한국풋살연맹 AI 자가진단 평가 기준을 통과하였으므로<br/>
              이에 <b>예비 승인 등급</b>을 부여하여 이 증서를 수여합니다.
            </p>
          </div>

          {/* 
             3. 좌우 분할 레이아웃 (전체 크기 50% 축소)
          */}
          <div className="flex w-full items-center justify-center mb-auto px-20">
             
             {/* 좌측: 인증 대상 (크기 대폭 축소) */}
             <div className="flex-1 flex flex-col items-center justify-center border-r border-[#C5A059]/30 py-2">
                <p className="text-sm text-gray-500 mb-2 font-bold tracking-widest border-b border-gray-400 pb-1">인증 대상 (Venue)</p>
                <p className="text-4xl font-black text-black leading-tight break-keep mb-1 text-center">{venueName}</p>
                <p className="text-xl font-bold text-gray-600 text-center">{courtName}</p>
             </div>

             {/* 우측: 등급 (크기 대폭 축소) */}
             <div className="flex-1 flex flex-col items-center justify-center py-2">
                <div className="inline-block border border-[#C5A059] px-6 py-1 rounded-full mb-2 bg-[#fff9eb] shadow-sm">
                   <span className="text-sm font-bold text-[#b08d55] tracking-widest">예비 승인 등급</span>
                </div>
                {/* 등급 문자: 150px -> 80px (약 50% 축소) */}
                <span className="text-[100px] font-black text-[#FF2D55] drop-shadow-md leading-none" style={{ textShadow: '2px 2px 0px rgba(0,0,0,0.1)' }}>
                  {result.grade}
                </span>
             </div>

          </div>

          {/* 4. 하단 푸터 (기존 유지) */}
          <div className="relative h-24 w-full flex items-end">
            
            {/* 중앙: 회장 명의 & 직인 */}
            <div className="absolute left-1/2 bottom-2 -translate-x-1/2 flex items-center justify-center">
               <p className="text-5xl font-black text-black tracking-widest whitespace-nowrap z-20 mr-2">
                 한국풋살연맹회장
               </p>
               <div className="relative w-24 h-24">
                  <img 
                    src="/111.png" 
                    alt="직인" 
                    className="absolute w-32 h-32 max-w-none object-contain opacity-90 mix-blend-multiply z-30" 
                    style={{ 
                      top: '50%', 
                      left: '-10px', 
                      transform: 'translateY(-50%)' 
                    }} 
                  />
               </div>
            </div>

            {/* 우측 하단: 날짜 & 대행기관 */}
            <div className="absolute -right-12 bottom-0 text-right w-[300px]">
               <p className="text-lg font-bold text-gray-800 mb-1">{today}</p>
               <p className="text-[10px] text-gray-500 tracking-tight">발급대행기관 : (주)리본코퍼레이션랩</p>
            </div>

          </div>

        </div>
      </div>

      <style>{`
        @media print {
          @page { size: landscape; margin: 0; }
          body { margin: 0; padding: 0; -webkit-print-color-adjust: exact; }
          .bg-\\[\\#FFFCF5\\] { transform: none !important; width: 100% !important; height: 100vh !important; box-shadow: none !important; border: none !important; }
        }
      `}</style>
      
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 print:hidden z-50">
          <button onClick={() => window.print()} className="py-3 px-8 bg-black text-white rounded-full font-bold flex items-center justify-center gap-2 hover:bg-gray-800 shadow-xl border border-white/20">
            <Printer size={20} /> 인증서 출력
          </button>
      </div>
    </div>
  );
};

// === 결과 페이지 ===
export default function ResultPage({ formData, onRestart }: { formData: FormData, onRestart: () => void }) {
  const result = calculateScore(formData);
  const [showCert, setShowCert] = useState(false);

  // 차트 텍스트 렌더러
  const renderTick = ({ payload, x, y, cx, cy }: any) => {
    const data = result.chartData.find((d: any) => d.subject === payload.value);
    const factor = 1.35; 
    const newX = cx + (x - cx) * factor;
    const newY = cy + (y - cy) * factor;

    return (
      <g>
        <text x={newX} y={newY - 8} textAnchor="middle" fill="#30D158" fontWeight="bold" fontSize={13}>
          {payload.value}
        </text>
        <text x={newX} y={newY + 8} textAnchor="middle" fill="#999" fontSize={11}>
          ({data.grade} / {Math.round(data.A / 100 * data.fullMark)}점)
        </text>
      </g>
    );
  };

  return (
    <div className="p-6 h-full overflow-y-auto bg-black text-white pb-20 relative">
      <h2 className="text-3xl font-black mb-2 tracking-tight">진단 결과</h2>
      <p className="text-gray-500 mb-8 font-medium">AI 기반 종합 분석 리포트</p>

      {/* 종합 등급 */}
      <div className="flex justify-center mb-8">
        <div className="w-48 h-48 rounded-full border-8 border-[#1C1C1E] flex flex-col items-center justify-center relative bg-[#1C1C1E] shadow-[0_0_40px_rgba(48,209,88,0.2)]">
            <div className="absolute inset-0 rounded-full border-8 border-[#30D158] border-t-transparent rotate-45"></div>
            <span className="text-gray-400 text-sm font-bold uppercase">Total Grade</span>
            <span className="text-7xl font-black text-white italic tracking-tighter">{result.grade}</span>
            <span className="text-[#30D158] font-bold mt-1">{result.totalScore}점</span>
        </div>
      </div>

      {/* 5축 그래프 */}
      <div className="bg-[#1C1C1E] rounded-3xl p-4 mb-2 border border-gray-800 h-[450px] flex flex-col items-center justify-center relative">
        <RadarChart width={340} height={340} outerRadius={100} data={result.chartData}>
          <PolarGrid gridType="polygon" stroke="#444" />
          <PolarAngleAxis dataKey="subject" tick={renderTick} />
          <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
          <Radar name="Score" dataKey="A" stroke="#30D158" strokeWidth={3} fill="#30D158" fillOpacity={0.4} />
        </RadarChart>
        <p className="text-center text-xs text-yellow-400 font-bold absolute bottom-4">* 등급 및 점수가 높을수록 우수한 평가입니다.</p>
      </div>

      {/* AI 솔루션 */}
      <div className="bg-[#1C1C1E] rounded-3xl p-6 mb-8 border border-gray-800 mt-6">
        <div className="flex flex-col items-center mb-6 border-b border-gray-700 pb-4">
          <div className="w-full h-20 bg-white rounded-lg flex items-center justify-center overflow-hidden p-0 mb-3">
             <img src="/555.png" alt="logo" className="w-full h-full object-contain scale-110" />
          </div>
          <h3 className="font-bold text-lg leading-snug text-white whitespace-pre-line text-center">
            K-풋살구장 그라운드 인증제{'\n'}개선 솔루션
          </h3>
        </div>
        <ul className="space-y-4">
          {result.feedback.map((text: string, idx: number) => (
            <li key={idx} className="flex items-start text-sm text-gray-300 leading-relaxed bg-black/30 p-3 rounded-lg border border-gray-700">
              <span className="text-[#30D158] mr-2 font-bold text-lg">•</span>
              {text}
            </li>
          ))}
        </ul>
      </div>

      <button onClick={() => setShowCert(true)} className="w-full py-4 bg-white text-black rounded-1xl font-bold text-lg mb-4 hover:bg-gray-200 transition-colors shadow-lg z-50 relative">
        인증서 출력하기
      </button>
      
      <button onClick={onRestart} className="w-full py-4 text-gray-500 font-bold text-sm">
        처음으로 돌아가기
      </button>

      {showCert && (
        <CertificatePage 
            result={result} 
            venueName={formData.venueName} 
            courtName={formData.courtName} 
            onClose={() => setShowCert(false)} 
        />
      )}
    </div>
  );
}
