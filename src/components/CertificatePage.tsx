// === 인증서 컴포넌트 (1장 출력 강제 고정 수정) ===
const CertificatePage = ({ result, venueName, courtName, onClose }: { result: any, venueName: string, courtName: string, onClose: () => void }) => {
  const today = new Date().toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' });
  
  return (
    <div className="fixed inset-0 bg-black/90 flex items-center justify-center p-4 z-50 backdrop-blur-sm overflow-auto">
      {/* 폰트 로드 및 인쇄 스타일 설정 */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&family=Noto+Serif+KR:wght@400;500;700;900&display=swap');
        .font-script { font-family: 'Great Vibes', cursive; }
        .font-trust { font-family: 'Noto Serif KR', serif; }
        
        /* 인쇄 설정 (강제 1페이지 고정) */
        @media print {
          @page { size: landscape; margin: 0; } /* 가로 방향, 여백 0 */
          
          /* 전체 숨기기 */
          body * { visibility: hidden; }
          
          /* 인증서 영역만 보이기 */
          #print-area, #print-area * { visibility: visible; }
          
          /* 인증서 위치 및 크기 강제 고정 */
          #print-area {
            position: fixed !important;
            left: 0 !important;
            top: 0 !important;
            width: 297mm !important; /* A4 가로 폭 */
            height: 210mm !important; /* A4 가로 높이 */
            transform: none !important; /* 화면 축소/확대 무시 */
            margin: 0 !important;
            padding: 0 !important;
            overflow: hidden !important; /* 넘치는 부분 자르기 (2페이지 방지) */
            border: none !important;
            box-shadow: none !important;
            z-index: 9999;
          }
          
          /* 인쇄 시 닫기 버튼 등 숨김 */
          .no-print { display: none !important; }
        }
      `}</style>

      {/* 
         ▼ 여기에 id="print-area"를 추가했습니다.
         이 ID가 있어야 위쪽 CSS가 작동해서 딱 1장만 출력됩니다.
      */}
      <div id="print-area" className="bg-[#FFFCF5] w-[1123px] h-[794px] shadow-2xl relative flex flex-col origin-center scale-[0.35] sm:scale-50 md:scale-65 lg:scale-75 xl:scale-90 transition-transform overflow-hidden font-trust text-[#1C1C1E]">
        
        {/* 닫기 버튼 */}
        <button onClick={onClose} className="no-print absolute top-6 right-6 p-3 bg-gray-200 rounded-full text-black hover:bg-gray-300 z-50"><X size={32}/></button>
        
        {/* === [배경] 테두리 === */}
        <div className="absolute inset-8 border-[10px] border-[#C5A059] z-0 pointer-events-none"></div>
        <div className="absolute inset-12 border-[2px] border-[#8B7355] z-0 pointer-events-none"></div>
        
        {/* === [배경] 워터마크 === */}
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.1] pointer-events-none z-0">
           <img src="/555.png" className="w-[600px]" alt="watermark"/>
        </div>

        {/* 1. 좌측 상단 로고 */}
        <div className="absolute top-8 left-8 z-30">
            <img src="/555.png" alt="Logo" className="h-16 object-contain" />
        </div>

        {/* === [컨텐츠 레이어] === */}
        <div className="relative z-20 w-full h-full px-28 py-24 flex flex-col justify-between">
          
          {/* 상단 헤더 영역 */}
          <div className="flex w-full items-start justify-center h-[180px]">
             <div className="text-center pt-2">
                <p className="font-script text-5xl text-[#C5A059] mb-4">Certificate of Achievement</p>
                <h1 className="text-5xl font-black tracking-widest leading-snug whitespace-pre-line text-[#1C1C1E]">
                  한국풋살연맹 AI 자가진단{'\n'}예비인증서
                </h1>
             </div>
          </div>

          {/* 인증 대상 */}
          <div className="absolute right-28 top-32 text-right min-w-[250px]">
            <p className="text-sm text-gray-500 mb-1 border-b border-gray-400 inline-block pb-1">인증 대상 (Venue)</p>
            <p className="text-2xl font-bold mt-1 break-keep leading-tight">{venueName}</p>
            <p className="text-lg text-gray-600 mt-1">{courtName}</p>
          </div>

          {/* 2. 중앙 본문 & 등급 영역 */}
          <div className="flex flex-col items-center justify-center flex-1 -mt-8">
            <p className="text-xl text-gray-700 text-center leading-loose font-medium mb-10">
              귀하의 풋살구장은 한국풋살연맹 AI 자가진단 평가 기준을 통과하였으므로<br/>
              이에 <b>예비 승인 등급</b>을 부여하여 이 증서를 수여합니다.
            </p>
            
            {/* 등급 표시 */}
            <div className="flex flex-col items-center relative mb-8">
               <div className="border-[2px] border-[#C5A059] px-8 py-2 rounded-full mb-4 bg-[#fff9eb] shadow-sm z-10">
                  <span className="text-xl font-bold text-[#b08d55] tracking-widest">예비 승인 등급</span>
               </div>
               
               <span className="text-[140px] font-black text-[#FF2D55] drop-shadow-lg leading-[0.8]" style={{ textShadow: '4px 4px 0px rgba(0,0,0,0.1)' }}>
                 {result.grade}
               </span>
            </div>
          </div>

          {/* 3. 하단 푸터 영역 */}
          <div className="relative h-24 w-full flex items-end">
            
            {/* 중앙: 회장 명의 & 직인 */}
            <div className="absolute left-1/2 bottom-2 -translate-x-1/2 flex items-center justify-center">
               <p className="text-5xl font-black text-black tracking-widest whitespace-nowrap z-20">
                 한국풋살연맹회장
               </p>
               <div className="relative w-24 h-24 ml-4">
                  <img 
                    src="/111.png" 
                    alt="직인" 
                    className="absolute w-32 h-32 max-w-none object-contain opacity-90 mix-blend-multiply z-30" 
                    style={{ 
                      top: '50%', 
                      left: '0', 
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
      
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 no-print z-50">
          <button onClick={() => window.print()} className="py-3 px-8 bg-black text-white rounded-full font-bold flex items-center justify-center gap-2 hover:bg-gray-800 shadow-xl border border-white/20">
            <Printer size={20} /> 인증서 출력
          </button>
      </div>
    </div>
  );
};
