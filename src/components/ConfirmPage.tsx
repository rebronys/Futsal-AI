import { FormData } from '../types';
import { ChevronLeft, CheckCircle } from 'lucide-react';

export default function ConfirmPage({ formData, onNext, onPrev }: { formData: FormData, onNext: () => void, onPrev: () => void }) {
  
  const safeStr = (val: any) => {
    if (val === undefined || val === null || val === '') return '-';
    if (Array.isArray(val)) return val.join(', ');
    return String(val);
  };

  const SummaryRow = ({ label, value }: { label: string, value: any }) => (
    <div className="flex justify-between py-3 border-b border-gray-800 last:border-0 text-sm">
      <span className="text-gray-500 w-1/3 shrink-0">{label}</span>
      {/* truncate 제거, 내용 전체 노출 */}
      <span className="text-white font-medium text-right w-2/3 break-words leading-relaxed">
        {value}
      </span>
    </div>
  );

  return (
    <div className="flex flex-col h-full bg-black text-white relative">
      <div className="px-6 pt-8 pb-4">
        <h2 className="text-3xl font-black tracking-tight">최종 확인</h2>
        <p className="text-gray-500 text-sm mt-1">제출 전 모든 정보를 확인하세요.</p>
      </div>

      <div className="flex-1 overflow-y-auto px-6 space-y-4 pb-24">
        <div className="bg-[#1C1C1E] rounded-2xl p-4 border border-gray-800">
          <h3 className="text-[#30D158] font-bold mb-3 text-sm uppercase">1. 기본 정보</h3>
          <SummaryRow label="풋살구장명" value={safeStr(formData.venueName)} />
          <SummaryRow label="구장(면)" value={safeStr(formData.courtName)} />
          <SummaryRow label="주소" value={`${safeStr(formData.address)} ${safeStr(formData.addressDetail)}`} />
          <SummaryRow label="연락처" value={safeStr(formData.contact)} />
          <SummaryRow label="웹사이트" value={safeStr(formData.website)} />
          <SummaryRow label="개장일" value={safeStr(formData.openDate)} />
          <SummaryRow label="주차" value={`${safeStr(formData.parkingCount)}대`} />
          <SummaryRow label="교통" value={`${safeStr(formData.transportType)} / 도보${safeStr(formData.transportWalkTime)}분`} />
        </div>

        <div className="bg-[#1C1C1E] rounded-2xl p-4 border border-gray-800">
          <h3 className="text-[#30D158] font-bold mb-3 text-sm uppercase">2. 경기장 시설</h3>
          <SummaryRow label="규격" value={`${safeStr(formData.pitchSizeX)}m x ${safeStr(formData.pitchSizeY)}m`} />
          <SummaryRow label="바닥/기초" value={`${safeStr(formData.floorType)} / ${safeStr(formData.foundation)}`} />
          <SummaryRow label="잔디정보" value={`${safeStr(formData.grassMfr)} (${safeStr(formData.grassId)})`} />
          <SummaryRow label="파일/패드" value={`${safeStr(formData.pileLength)} / ${safeStr(formData.shockPad)}`} />
          <SummaryRow label="충진재" value={safeStr(formData.infill)} />
          <SummaryRow label="상태" value={`평탄:${safeStr(formData.flatness)} / 마모:${safeStr(formData.wearScore)}점`} />
          <SummaryRow label="이격/보수" value={`${safeStr(formData.lineDistance)}cm / ${safeStr(formData.repairDate)}`} />
        </div>

        <div className="bg-[#1C1C1E] rounded-2xl p-4 border border-gray-800">
          <h3 className="text-[#30D158] font-bold mb-3 text-sm uppercase">3. 안전 시설</h3>
          <SummaryRow label="조명" value={`${safeStr(formData.lighting)}(${safeStr(formData.lux)}lux)`} />
          <SummaryRow label="펜스" value={`${safeStr(formData.fence)}(${safeStr(formData.fenceHeight)}cm)`} />
          <SummaryRow label="펜스형태" value={safeStr(formData.fenceType)} />
          <SummaryRow label="골대" value={`${safeStr(formData.goalSizeX)}x${safeStr(formData.goalSizeY)}m / ${safeStr(formData.goalFixed)}`} />
          <SummaryRow label="안전장비" value={`소방:${safeStr(formData.fireKit)} AED:${safeStr(formData.aed)} 보험:${safeStr(formData.insurance)}`} />
        </div>
        
        <div className="bg-[#1C1C1E] rounded-2xl p-4 border border-gray-800">
          <h3 className="text-[#30D158] font-bold mb-3 text-sm uppercase">4. 서비스</h3>
          <SummaryRow label="상주인력" value={safeStr(formData.staff)} />
          <SummaryRow label="이용료" value={`${safeStr(formData.hourlyRate)}만원`} />
          <SummaryRow label="빈도시간" value={`${safeStr(formData.dailyUsage)}시간`} />
          <SummaryRow label="예약방식" value={safeStr(formData.reservationMethod)} />
          <SummaryRow label="편의시설" value={`탈의:${safeStr(formData.changingRoom)} 샤워:${safeStr(formData.showerRoom)} 화장:${safeStr(formData.toilet)} CCTV:${safeStr(formData.cctv)}`} />
        </div>
      </div>

      <div className="p-6 bg-[#1C1C1E] border-t border-gray-800 flex gap-4 absolute bottom-0 w-full max-w-md z-20">
        <button onClick={onPrev} className="w-16 h-16 rounded-full bg-[#2C2C2E] text-white flex items-center justify-center hover:bg-gray-700"><ChevronLeft size={28} /></button>
        <button onClick={onNext} className="flex-1 h-16 rounded-full bg-[#30D158] text-black font-bold text-xl flex items-center justify-center gap-2 hover:bg-green-400">
          <span>⚽️ 최종 제출</span> <CheckCircle size={24} />
        </button>
      </div>
    </div>
  );
}
