import { useForm } from 'react-hook-form';
import { StepProps } from '../types';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { useEffect } from 'react';

export default function SafetyForm({ onNext, onPrev, defaultValues }: StepProps) {
  const { register, handleSubmit, watch, setValue } = useForm({ defaultValues });
  const lighting = watch('lighting');
  const fence = watch('fence');

  useEffect(() => {
    if (lighting === '무') setValue('lux', '');
    if (fence === '무') setValue('fenceHeight', '');
  }, [lighting, fence, setValue]);

  const inputClass = "w-full h-14 bg-[#1C1C1E] rounded-2xl px-4 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-[#30D158] transition-all border border-gray-800 disabled:opacity-50";
  const labelClass = "block text-sm font-bold text-gray-400 mb-2 ml-1";
  
  // 수정된 셀렉트 박스 스타일 (일반 입력창과 동일하게 변경하여 디자인 통일)
  const selectClass = "w-full h-14 bg-[#1C1C1E] rounded-2xl px-4 text-white font-bold outline-none border border-gray-800 focus:border-[#30D158]";

  return (
    <form onSubmit={handleSubmit(onNext)} className="flex flex-col h-full bg-black text-white relative">
      <div className="px-6 pt-8 pb-4">
        <h2 className="text-3xl font-black tracking-tight">안전 시설</h2>
        <p className="text-gray-500 text-sm mt-1">이용자 안전 필수 항목 점검</p>
      </div>

      <div className="flex-1 overflow-y-auto px-6 space-y-6 pb-24">
        {/* 조명 & 펜스 */}
        <div className="grid grid-cols-2 gap-4">
            <div><label className={labelClass}>조명</label><select {...register('lighting')} className={inputClass}><option value="유">유</option><option value="무">무</option></select></div>
            <div><label className={labelClass}>조도 (LUX)</label><input {...register('lux')} disabled={lighting === '무'} className={inputClass} /></div>
            <div><label className={labelClass}>펜스</label><select {...register('fence')} className={inputClass}><option value="유">유</option><option value="무">무</option></select></div>
            <div><label className={labelClass}>높이 (cm)</label><input {...register('fenceHeight')} disabled={fence === '무'} className={inputClass} /></div>
        </div>

        {/* 골대 관련 */}
        <div className="bg-[#1C1C1E] p-4 rounded-2xl border border-gray-800 space-y-4">
           <div className="grid grid-cols-2 gap-4">
              <div><label className={labelClass}>골대 가로</label><input {...register('goalSizeX')} placeholder="3m" className={inputClass} /></div>
              <div><label className={labelClass}>골대 세로</label><input {...register('goalSizeY')} placeholder="2m" className={inputClass} /></div>
           </div>
           <div className="grid grid-cols-2 gap-4">
              <div><label className={labelClass}>골대 고정여부</label>
                  <select {...register('goalFixed')} className={inputClass}><option value="고정형">고정형</option><option value="이동형">이동형</option></select>
              </div>
              <div><label className={labelClass}>보호대 설치</label>
                  <select {...register('goalPadding')} className={inputClass}><option value="설치">설치됨</option><option value="미설치">미설치</option></select>
              </div>
           </div>
        </div>

        {/* 필수 안전 장비 (디자인 개선: 큰 셀렉트 박스 사용) */}
        <div>
            <label className={labelClass}>필수 안전 장비 보유 현황</label>
            <div className="grid grid-cols-3 gap-3">
                {['소방/구급함', 'AED', '배상책임보험'].map((item) => (
                    <div key={item}>
                        <label className="text-xs text-gray-500 mb-1 block text-center">{item}</label>
                        <select 
                          {...register(item === '소방/구급함' ? 'fireKit' : item === 'AED' ? 'aed' : 'insurance')} 
                          className={selectClass}
                        >
                            <option value="유">유</option>
                            <option value="무">무</option>
                        </select>
                    </div>
                ))}
            </div>
        </div>
      </div>

      <div className="p-6 bg-[#1C1C1E] border-t border-gray-800 flex gap-4 absolute bottom-0 w-full max-w-md z-20">
        <button type="button" onClick={onPrev} className="w-16 h-16 rounded-full bg-[#2C2C2E] text-white flex items-center justify-center hover:bg-gray-700"><ChevronLeft size={28} /></button>
        <button type="submit" className="flex-1 h-16 rounded-full bg-[#30D158] text-black font-bold text-xl flex items-center justify-center gap-2 hover:bg-green-400 transition-colors">
          <span>⚽️ 다음</span> <ChevronRight strokeWidth={3} size={24} />
        </button>
      </div>
    </form>
  );
}
