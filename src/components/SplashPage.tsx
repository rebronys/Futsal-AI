import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

export default function SplashPage({ onStart }: { onStart: () => void }) {
  return (
    <div className="flex flex-col items-center justify-between h-full p-8 bg-black text-white relative overflow-hidden">
      {/* 배경 오로라 효과 */}
      <div className="absolute top-[-20%] left-[-20%] w-96 h-96 bg-[#30D158] opacity-20 rounded-full blur-[100px]" />
      <div className="absolute bottom-[-20%] right-[-20%] w-96 h-96 bg-blue-500 opacity-20 rounded-full blur-[100px]" />

      <div className="z-10 flex flex-col items-center mt-32 w-full">
        {/* 
          [수정됨] 로고 배경 박스 크기 조정 
          - w-64 (가로 넓게)
          - h-32 (세로 줄임) -> 직사각형 형태
          - p-4 (여백 적당히)
        */}
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-72 h-36 bg-white rounded-3xl flex items-center justify-center mb-10 shadow-2xl p-4"
        >
          <img 
            src="/555.png" 
            alt="한국풋살연맹" 
            className="w-full h-full object-contain"
            onError={(e) => {
              e.currentTarget.style.display='none'; 
              const parent = e.currentTarget.parentElement;
              if (parent) parent.innerText = 'Logo';
            }}
          />
        </motion.div>
        
        <h1 className="text-4xl font-black text-center mb-2 tracking-tight">풋살구장<br/><span className="text-[#30D158]">AI 인증 솔루션</span></h1>
        <p className="text-gray-400 text-center text-sm font-medium mt-2">한국풋살연맹 K-풋살 그라운드 인증제</p>
      </div>

      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={onStart}
        className="w-full py-5 bg-[#30D158] rounded-2xl font-bold text-black text-xl flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(48,209,88,0.4)] z-10"
      >
        진단 시작하기 <ChevronRight strokeWidth={3} />
      </motion.button>
    </div>
  );
}
