import { useForm } from 'react-hook-form';
import { StepProps } from '../types';
import { ChevronRight, ChevronLeft } from 'lucide-react';

export default function FacilityForm({ onNext, onPrev, defaultValues }: StepProps) {
  const { register, handleSubmit, watch, setValue } = useForm({ defaultValues });
  const selectedInfill = watch('infill') || [];
  
  const handleCheckbox = (val: string) => {
    const current = selectedInfill;
    setValue('infill', current.includes(val) ? current.filter(i => i !== val) : [...current, val]);
  }

  const inputClass = "w-full h-14 bg-[#1C1C1E] rounded-2xl px-4 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-[#30D158] transition-all border border-gray-800";
  const labelClass = "block text-sm font-bold text-gray-400 mb-2 ml-1";
  const subLabelClass = "text-xs text-[#30D158] font-normal ml-1"; 

  return (
    <form onSubmit={handleSubmit(onNext)} className="flex flex-col h-full bg-black text-white relative">
      <div className="px-6 pt-8 pb-4">
        <h2 className="text-3xl font-black tracking-tight">경기장 시설</h2>
        <p className="text-gray-500 text-sm mt-1">잔디 및 바닥 상태 상세 점검</p>
      </div>

      <div className="flex-1 overflow-y-auto px-6 space-y-6 pb-32"> {/* 하단 여백 충분히 확보 */}
        {/* 1. 규격 */}
        <div className="grid grid-cols-2 gap-4">
          <div><label className={labelClass}>가로(m)</label><input {...register('pitchSizeX')} placeholder="0m" className={inputClass} /></div>
          <div><label className={labelClass}>세로(m)</label><input {...register('pitchSizeY')} placeholder="0m" className={inputClass} /></div>
        </div>

        {/* 2. 바닥 기초/형태 */}
        <div className="grid grid-cols-2 gap-4">
          <div><label className={labelClass}>바닥 기초공사</label>
            <select {...register('foundation')} className={inputClass}>
              <option value="콘크리트">콘크리트</option><option value="흙바닥">흙바닥</option><option value="배수공사">배수공사</option>
            </select>
          </div>
          <div><label className={labelClass}>잔디 형태</label>
            <select {...register('floorType')} className={inputClass}>
              <option value="인조잔디">인조잔디</option><option value="천연잔디">천연잔디</option>
            </select>
          </div>
        </div>

        {/* 3. 잔디 정보 (높이 정렬 수정) */}
        <div className="bg-[#1C1C1E] p-4 rounded-2xl border border-gray-800 space-y-4">
          <div><label className={labelClass}>바닥충격패드</label>
               <select {...register('shockPad')} className={inputClass}><option value="설치">패드 설치</option><option value="미설치">패드 미설치</option></select>
          </div>

          <div className="grid grid-cols-2 gap-4 items-end"> {/* items-end로 정렬 */}
            <div><label className={labelClass}>잔디 제조사</label>
              <select {...register('grassMfr')} className={inputClass}>
                <option value="코오롱">코오롱</option><option value="리보니스">리보니스</option><option value="에스빌드">에스빌드</option><option value="기타">기타</option>
              </select>
            </div>
            <div>
              <label className={`${labelClass} mb-1`}>잔디 품번 <span className={subLabelClass}>(모델명)</span></label>
              {/* 높이 강제 고정 및 패딩 조정 */}
              <input {...register('grassId')} placeholder="품번 입력" className={`${inputClass} pt-3`} />
            </div>
          </div>
          
          <div>
            <label className={labelClass}>파일 길이 <span className={subLabelClass}>(최초 설치시 길이)</span></label>
            <select {...register('pileLength')} className={inputClass}>
                <option value="55mm">55mm</option><option value="45mm">45mm</option><option value="35mm">35mm</option>
            </select>
          </div>
        </div>

        {/* 4. 마모도 등 */}
        <div className="bg-[#1C1C1E] p-4 rounded-2xl border border-gray-800 space-y-4">
           <div>
               <label className={labelClass}>마모도(100점) <span className={subLabelClass}>*관리자 셀프 진단</span></label>
               <input {...register('wearScore')} type="number" placeholder="점수" className={inputClass} />
           </div>
           
           <div className="grid grid-cols-2 gap-4">
                <div><label className={labelClass}>평탄성</label>
                    <select {...register('flatness')} className={inputClass}><option value="매우양호">매우양호</option><option value="양호">양호</option><option value="보통">보통</option><option value="미흡">미흡</option></select>
                </div>
                <div><label className={labelClass}>라인 이격(cm)</label><input {...register('lineDistance')} type="number" placeholder="cm" className={inputClass} /></div>
           </div>
           <div><label className={labelClass}>최신 보수일</label><input type="date" {...register('repairDate')} className={inputClass} /></div>
        </div>

        {/* 5. 충진재 */}
        <div><label className={labelClass}>충진재 (중복 선택)</label>
          <div className="grid grid-cols-2 gap-3">
            {['고무칩', '규사', '코르크', '알갱이'].map(item => (
              <div key={item} onClick={() => handleCheckbox(item)} className={`flex items-center p-3 rounded-xl border cursor-pointer ${selectedInfill.includes(item) ? 'bg-[#30D158]/20 border-[#30D158]' : 'bg-[#1C1C1E] border-gray-800'}`}>
                <div className={`w-5 h-5 rounded flex items-center justify-center mr-2 border ${selectedInfill.includes(item) ? 'bg-[#30D158] border-[#30D158]' : 'border-gray-500'}`}>
                  {selectedInfill.includes(item) && <span className="text-black text-xs font-bold">✓</span>}
                </div>
                <span className="text-sm font-bold text-white">{item}</span>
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
