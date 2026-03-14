import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { StepProps } from '../types';
import { Search, ChevronRight, ChevronLeft, Calendar, X } from 'lucide-react';

declare global { interface Window { daum: any; } }

export default function BasicInfoForm({ onNext, onPrev, defaultValues }: StepProps) {
  const { register, handleSubmit, watch, setValue } = useForm({ defaultValues });
  const transportType = watch('transportType');
  const [showAddressModal, setShowAddressModal] = useState(false);

  const handleAddressSearch = () => {
    new window.daum.Postcode({
      oncomplete: function(data: any) {
        setValue('address', data.address);
        setShowAddressModal(false);
      }
    }).open();
  };

  const inputClass = "w-full h-14 bg-[#1C1C1E] rounded-2xl px-4 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-[#30D158] transition-all border border-gray-800";
  const labelClass = "block text-sm font-bold text-gray-400 mb-2 ml-1";

  return (
    <form onSubmit={handleSubmit(onNext)} className="flex flex-col h-full bg-black text-white relative">
      <div className="px-6 pt-8 pb-4">
        <h2 className="text-3xl font-black tracking-tight">기본 정보</h2>
        <p className="text-gray-500 text-sm mt-1">누락된 항목 없이 꼼꼼히 입력해주세요.</p>
      </div>

      <div className="flex-1 overflow-y-auto px-6 space-y-6 pb-24">
        
        {/* 주소 및 상세주소 */}
        <div className="space-y-3">
          <label className={labelClass}>주소</label>
          <div className="relative cursor-pointer" onClick={handleAddressSearch}>
            <input {...register('address', { required: true })} placeholder="도로명 주소 검색" readOnly className={`${inputClass} pr-12 cursor-pointer`} />
            <div className="absolute right-2 top-2 w-10 h-10 bg-[#30D158] rounded-xl flex items-center justify-center text-black">
              <Search size={20} strokeWidth={3} />
            </div>
          </div>
          <input {...register('addressDetail')} placeholder="상세 주소 입력 (예: B1층, 101호)" className={inputClass} />
        </div>

        <div><label className={labelClass}>풋살구장명 (전체 시설명)</label>
             <input {...register('venueName', { required: true })} placeholder="예: 리보니스 풋살장" className={inputClass} />
        </div>
        <div><label className={labelClass}>구장 이름 (개별 면)</label>
             <input {...register('courtName', { required: true })} placeholder="예: 1번 구장 (A구장)" className={inputClass} />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div><label className={labelClass}>연락처</label><input {...register('contact')} placeholder="010-0000-0000" className={inputClass} /></div>
          <div><label className={labelClass}>개장연월일</label>
            <div className="relative">
              <input type="date" {...register('openDate')} className={`${inputClass} appearance-none`} />
              <Calendar className="absolute right-4 top-4 text-gray-500 pointer-events-none" size={20} />
            </div>
          </div>
        </div>
        
        {/* 웹사이트/SNS 추가 */}
        <div><label className={labelClass}>웹사이트 / SNS 주소</label>
             <input {...register('website')} placeholder="https://instagram.com/..." className={inputClass} />
        </div>

        <div><label className={labelClass}>주차 가능 대수 (0~30대)</label>
          <select {...register('parkingCount')} className={inputClass}>
             {Array.from({ length: 51 }, (_, i) => (<option key={i} value={i}>{i}대</option>))}
          </select>
        </div>

        <div className="bg-[#1C1C1E] p-4 rounded-2xl border border-gray-800">
          <label className={labelClass}>대중교통 접근성</label>
          <div className="flex gap-2 mb-3">
            <label className={`flex-1 py-3 rounded-xl text-center font-bold cursor-pointer transition-all ${transportType === 'subway' ? 'bg-[#30D158] text-black' : 'bg-black text-gray-400 border border-gray-700'}`}>
              <input type="radio" value="subway" {...register('transportType')} className="hidden" />지하철
            </label>
            <label className={`flex-1 py-3 rounded-xl text-center font-bold cursor-pointer transition-all ${transportType === 'bus' ? 'bg-[#30D158] text-black' : 'bg-black text-gray-400 border border-gray-700'}`}>
              <input type="radio" value="bus" {...register('transportType')} className="hidden" />버스
            </label>
          </div>
          <select {...register('transportWalkTime')} className={inputClass}>
            {Array.from({ length: 30 }, (_, i) => (<option key={i + 1} value={i + 1}>하차 후 도보 {i + 1}분</option>))}
          </select>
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
