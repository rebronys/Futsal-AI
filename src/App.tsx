import { useState, useEffect } from 'react';
import SplashPage from './components/SplashPage';
import BasicInfoForm from './components/BasicInfoForm';
import FacilityForm from './components/FacilityForm';
import SafetyForm from './components/SafetyForm';
import ServiceForm from './components/ServiceForm';
import PhotoUpload from './components/PhotoUpload';
import ConfirmPage from './components/ConfirmPage';
import ResultPage from './components/ResultPage';
import { FormData } from './types';

const INITIAL_DATA: FormData = {
  fieldUniqueId: '', address: '', parkingCount: '0', transportType: 'subway', transportWalkTime: '5',
  pitchSize: '', shockPad: false, infill: [],
  safetyPadding: false, safetyNet: false,
  hourlyRate: '5', reservationMethod: [],
  grassPhotos: null
};

function App() {
  const [step, setStep] = useState(0); // 0: Splash, 1~5: Forms, 6: Confirm, 7: Result
  const [formData, setFormData] = useState<FormData>(INITIAL_DATA);

  // 로컬 스토리지 자동 저장/로드
  useEffect(() => {
    const saved = localStorage.getItem('futsal_cert_data');
    if (saved) {
      setFormData(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    if (step > 0) {
      localStorage.setItem('futsal_cert_data', JSON.stringify(formData));
    }
  }, [formData, step]);

  const handleNext = (data: Partial<FormData>) => {
    setFormData(prev => ({ ...prev, ...data }));
    setStep(prev => prev + 1);
  };

  const handlePrev = () => setStep(prev => prev - 1);

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center">
      <div className="w-full max-w-md bg-white shadow-2xl min-h-screen flex flex-col">
        {step === 0 && <SplashPage onStart={() => setStep(1)} />}
        
        {/* 진행바 (Step 1~6일 때만 표시) */}
        {step >= 1 && step <= 6 && (
          <div className="w-full h-2 bg-gray-100">
            <div 
              className="h-full bg-[#FF2D55] transition-all duration-300" 
              style={{ width: `${(step / 6) * 100}%` }}
            />
          </div>
        )}

        <div className="flex-1 overflow-y-auto">
          {step === 1 && <BasicInfoForm defaultValues={formData} onNext={handleNext} onPrev={() => setStep(0)} />}
          {step === 2 && <FacilityForm defaultValues={formData} onNext={handleNext} onPrev={handlePrev} />}
          {step === 3 && <SafetyForm defaultValues={formData} onNext={handleNext} onPrev={handlePrev} />}
          {step === 4 && <ServiceForm defaultValues={formData} onNext={handleNext} onPrev={handlePrev} />}
          {step === 5 && <PhotoUpload defaultValues={formData} onNext={handleNext} onPrev={handlePrev} />}
          {step === 6 && <ConfirmPage formData={formData} onNext={() => setStep(7)} onPrev={handlePrev} />}
          {step === 7 && <ResultPage formData={formData} onRestart={() => setStep(0)} />}
        </div>
      </div>
    </div>
  );
}

export default App;
