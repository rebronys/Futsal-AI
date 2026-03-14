import { useForm } from 'react-hook-form';
import { StepProps } from '../types';
import { ChevronRight, ChevronLeft } from 'lucide-react';

export default function ServiceForm({ onNext, onPrev, defaultValues }: StepProps) {
  const { register, handleSubmit, watch, setValue } = useForm({ defaultValues });
  const methods = watch('reservationMethod') || [];
  
  const handleMethod = (val: string) => {
    const current = methods;
    setValue('reservationMethod', current.includes(val) ? current.filter(i => i !== val) : [...current, val]);
  }

  const inputClass = "w-full h-14 bg-[#1C1C1E] rounded-2xl px-4 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-[#30D158] transition-all border border-gray-800";
  const labelClass = "block text-sm font-bold text-gray-400 mb-2 ml-1";
  // 수정된 셀렉트 스타일
  const selectClass = "w-full h-14 bg-[#1C1C1E] rounded-2xl px-4 text-white font-bold outline-none border border-gray-800 focus:border-[#30D158] text-center";

  return (
    <form onSubmit={handleSubmit(onNext)} className="flex flex-col h-full bg-black text-white relative">
      <div className="px-6 pt-8 pb-4">
        <h2 className="text-3xl font-black tracking-tight">서비스 시설</h2>
        <p className="text-gray-500 text-sm mt-1">편의 시설 및 운영 현황입니다.</p>
      </div>

      <div className="flex-1 overflow-y-auto px-6 space-y-6 pb-24">
        
        {/* 상주인력 */}
        <div><label className={labelClass}>상주 인력 현황</label>
             <select {...register('staff')} className={inputClass}>
               <option value="상시 상주">상시 상주</option>
               <option value="부분 상주">부분 상주</option>
               <option value="비상주">비상주 (무인)</option>
             </select>
        </div>

        {/* 용어 변경: 1일 사용 빈도시간 */}
        <div><label className={labelClass}>1일 사용 빈도시간</label>
             <select {...register('dailyUsage')} className={inputClass}>
               {Array.from({length: 24}, (_, i) => i + 1).map(num => (<option key={num} value={num}>{num}시간</option>))}
             </select>
        </div>
        
        {/* 편의시설: 디자인 개선 (유/무 텍스트 처리) */}
        <div>
            <label className={labelClass}>편의시설 보유 현황 (유/무)</label>
            <div className="grid grid-cols-4 gap-2">
                {['탈의실', '샤워실', '화장실', 'CCTV'].map((item) => (
                    <div key={item}>
                        <label className="text-[10px] text-gray-400 mb-1 block text-center">{item}</label>
                        <select 
                          {...register(item === '탈의실' ? 'changingRoom' : item === '샤워실' ? 'showerRoom' : item === '화장실' ? 'toilet' : 'cctv')} 
                          className={selectClass}
                        >
                            <option value="유">유</option>
                            <option value="무">무</option>
                        </select>
                    </div>
                ))}
            </div>
        </div>
        
        <div><label className={labelClass}>1시간 이용료</label>
            <select {...register('hourlyRate')} className={inputClass}>
                {Array.from({length: 15}, (_, i) => i + 1).map(num => (<option key={num} value={num}>{num}만원</option>))}
            </select>
        </div>
        
        <div><label className={labelClass}>예약 방식</label>
             <div className="space-y-2">
                {['전화예약', '자체사이트', '예약플랫폼', '기타'].map(m => (
                    <div key={m} onClick={() => handleMethod(m)} 
                         className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer ${methods.includes(m) ? 'bg-[#30D158] border-[#30D158] text-black' : 'bg-[#1C1C1E] border-gray-800 text-gray-400'}`}>
                        <span className="font-bold text-sm">{m}</span>{methods.includes(m) && <span className="font-bold">✓</span>}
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
