import { StepProps } from '../types';
import { ChevronRight, ChevronLeft, Upload, CheckCircle } from 'lucide-react';
import { useState } from 'react';

export default function PhotoUpload({ onNext, onPrev }: StepProps) {
  const [photos, setPhotos] = useState<{ close: File|null, side: File|null, floor: File|null }>({
    close: null, side: null, floor: null
  });

  const handleFileChange = (type: 'close' | 'side' | 'floor', e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setPhotos(prev => ({ ...prev, [type]: e.target.files![0] }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!photos.close || !photos.side || !photos.floor) {
      alert("3가지 항목의 사진을 모두 업로드해주세요.");
      return;
    }
    onNext({ photoClose: photos.close, photoSide: photos.side, photoFloor: photos.floor });
  };

  const UploadBox = ({ type, label }: { type: 'close' | 'side' | 'floor', label: string }) => (
    <div className={`relative h-32 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all ${photos[type] ? 'border-[#30D158] bg-[#30D158]/10' : 'border-gray-700 bg-[#1C1C1E]'}`}>
      <input type="file" accept="image/*" onChange={(e) => handleFileChange(type, e)} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
      {photos[type] ? (
        <>
          <CheckCircle className="text-[#30D158] mb-2" />
          <p className="text-[#30D158] font-bold text-sm">업로드 완료</p>
          <p className="text-gray-500 text-xs mt-1 truncate max-w-[80%]">{photos[type]?.name}</p>
        </>
      ) : (
        <>
          <Upload className="text-gray-500 mb-2" />
          <p className="text-gray-300 font-bold text-sm">{label}</p>
          <p className="text-gray-600 text-xs mt-1">클릭하여 선택</p>
        </>
      )}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="flex flex-col h-full bg-black text-white relative">
      <div className="px-6 pt-8 pb-4">
        <h2 className="text-3xl font-black tracking-tight">사진 업로드</h2>
        <p className="text-gray-500 text-sm mt-1">정확한 진단을 위해 필수 사진 3장을 올려주세요.</p>
      </div>

      <div className="flex-1 px-6 pb-24 space-y-4">
        <UploadBox type="close" label="1) 근접 사진" />
        <UploadBox type="side" label="2) 측면 인조잔디 사진" />
        <UploadBox type="floor" label="3) 바닥 노면 사진" />
      </div>

      <div className="p-6 bg-[#1C1C1E] border-t border-gray-800 flex gap-4 absolute bottom-0 w-full max-w-md z-20">
        <button type="button" onClick={onPrev} className="w-16 h-16 rounded-full bg-[#2C2C2E] text-white flex items-center justify-center hover:bg-gray-700"><ChevronLeft size={28} /></button>
        <button type="submit" className="flex-1 h-16 rounded-full bg-[#30D158] text-black font-bold text-xl flex items-center justify-center gap-2 hover:bg-green-400 transition-colors">
          <span>⚽️ 결과 분석</span> <ChevronRight strokeWidth={3} size={24} />
        </button>
      </div>
    </form>
  );
}
