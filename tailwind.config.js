/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ios: {
          bg: '#000000',       // 완전 검정 배경
          card: '#1C1C1E',     // 카드 배경 (진한 회색)
          input: '#2C2C2E',    // 입력창 배경 (연한 회색)
          text: '#FFFFFF',     // 흰색 텍스트
          subtext: '#8E8E93',  // 보조 텍스트 (회색)
          primary: '#30D158',  // 애플 피트니스 형광 초록 (액션 버튼)
          danger: '#FF453A',   // 경고/삭제 빨강
          blue: '#0A84FF',     // 포인트 파랑
        }
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'San Francisco', 'Helvetica Neue', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}
