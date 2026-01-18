import { useState } from 'react';
import { ChevronLeft, GripVertical, HelpCircle } from 'lucide-react';
import svgPaths from "../../imports/svg-p59rlklr9o";

export interface SignupData {
  name: string;
  age: number;
  sex: string;
  priorities: string[];
}

interface SignupQuestionsProps {
  onNext: (data: SignupData) => void;
  onBack: () => void;
}

const PRIORITIES = [
  { id: 'dating', label: 'Dating', position: 1 },
  { id: 'friends', label: 'Friends', position: 2 },
  { id: 'collaborate', label: 'Collaborate', position: 3 },
  { id: 'safe-space', label: 'Safe Space', position: 4 },
];

export function SignupQuestions({ onNext, onBack }: SignupQuestionsProps) {
  const [name, setName] = useState('');
  const [age, setAge] = useState(22);
  const [sex, setSex] = useState('Male');
  const [priorities, setPriorities] = useState(PRIORITIES);
  const [draggedItem, setDraggedItem] = useState<number | null>(null);

  const handleDragStart = (index: number) => {
    setDraggedItem(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedItem === null || draggedItem === index) return;

    const newPriorities = [...priorities];
    const draggedItemContent = newPriorities[draggedItem];
    newPriorities.splice(draggedItem, 1);
    newPriorities.splice(index, 0, draggedItemContent);
    
    setDraggedItem(index);
    setPriorities(newPriorities);
  };

  const handleDragEnd = () => {
    setDraggedItem(null);
  };

  const handleContinue = () => {
    onNext({
      name,
      age,
      sex,
      priorities: priorities.map(p => p.id),
    });
  };

  const canContinue = name.trim().length > 0;

  return (
    <div className="min-h-screen bg-black text-white relative overflow-y-auto">
      {/* Background gradient effects */}
      <div className="fixed flex h-[195.363px] items-center justify-center left-[171px] top-[600px] w-[626.238px] pointer-events-none" style={{ '--transform-inner-width': '0', '--transform-inner-height': '0' } as React.CSSProperties}>
        <div className="flex-none rotate-[9.91deg]">
          <div className="h-[90px] relative w-[620px]">
            <div className="absolute inset-[-104.44%_-15.16%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 808 278">
                <g filter="url(#filter0_f_signup)" opacity="0.2">
                  <ellipse cx="404" cy="139" fill="#C391F3" rx="310" ry="45" />
                </g>
                <defs>
                  <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="278" id="filter0_f_signup" width="808" x="0" y="0">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                    <feGaussianBlur result="effect1_foregroundBlur_signup" stdDeviation="47" />
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </div>
      <div className="fixed flex h-[628.204px] items-center justify-center left-[-168px] top-[162px] w-[392.164px] pointer-events-none" style={{ '--transform-inner-width': '0', '--transform-inner-height': '0' } as React.CSSProperties}>
        <div className="flex-none rotate-[294.088deg]">
          <div className="h-[152.385px] relative w-[620px]">
            <div className="absolute inset-[-101.06%_-24.84%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 928 460.385">
                <g filter="url(#filter0_f_signup2)" opacity="0.2">
                  <ellipse cx="464" cy="230.193" fill="#277FA7" rx="310" ry="76.1926" />
                </g>
                <defs>
                  <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="460.385" id="filter0_f_signup2" width="928" x="0" y="0">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                    <feGaussianBlur result="effect1_foregroundBlur_signup2" stdDeviation="77" />
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed Header */}
      <div className="sticky top-0 bg-black/80 backdrop-blur-xl z-50 pb-4">
        {/* Status Bar */}
        <div className="relative left-[20px] top-[12px] right-[20px] h-[60px]">
          <div className="absolute h-[11.336px] right-[0.34px] top-[24px] w-[66.662px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 66.6612 11.3363">
              <g>
                <g>
                  <path d={svgPaths.p3fa9d980} opacity="0.35" stroke="white" />
                  <path d={svgPaths.p319c9ec0} fill="white" opacity="0.4" />
                  <path d={svgPaths.p1e7c0280} fill="white" />
                </g>
                <path clipRule="evenodd" d={svgPaths.p1d7c8600} fill="white" fillRule="evenodd" />
                <path clipRule="evenodd" d={svgPaths.p3e2de00} fill="white" fillRule="evenodd" />
              </g>
            </svg>
          </div>
          <p className="absolute font-['SF_Pro_Display:Bold',sans-serif] leading-[normal] left-[35.5px] text-[15px] text-center text-white top-[21px] translate-x-[-50%]">9:41</p>
          <div className="absolute h-[36px] left-1/2 top-[12px] translate-x-[-50%] w-[124px]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 124 36">
              <path d={svgPaths.p11a6c500} fill="#020617" />
            </svg>
          </div>
        </div>

        {/* Back Button */}
        <button 
          onClick={onBack}
          className="absolute left-[16px] top-[64px] size-[28px] flex items-center justify-center z-50"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>

        {/* Progress Bar */}
        <div className="relative left-1/2 top-[62px] translate-x-[-50%] w-fit mb-4">
          <div className="backdrop-blur-[42px] bg-[rgba(255,255,255,0.12)] h-[7px] rounded-[92px] w-[236px]" />
          <div className="absolute bg-[#c391f3] h-[7px] left-0 rounded-[40px] top-0 w-[180px]" />
        </div>

        {/* Divider Line */}
        <div className="h-0 w-full mt-8">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 430 1">
            <line stroke="white" strokeOpacity="0.2" x2="430" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="relative z-10 px-[21px] pb-32">
        {/* Title */}
        <div className="text-center mb-8">
          <p className="font-['Geist:SemiBold',sans-serif] font-semibold text-[24px] tracking-[-0.72px] text-white mb-[6px]">
            Signup Questions
          </p>
          <p className="font-['Geist:Regular',sans-serif] font-normal opacity-80 text-[16px] text-white">
            Tell us a little about yourself.
          </p>
        </div>

        {/* Help Icon */}
        <div className="absolute right-[18px] top-[55px]">
          <div className="size-[48px] rounded-full backdrop-blur-[84px] bg-[rgba(255,255,255,0.06)] border border-white/20 flex items-center justify-center">
            <HelpCircle className="w-6 h-6 text-white" />
          </div>
        </div>

        {/* Form Content */}
        <div className="space-y-[20px]">
          {/* Name Input */}
          <div className="relative">
            <p className="font-['Onest:Medium',sans-serif] font-medium text-[16px] text-white mb-3">
              Tell us your name.
            </p>
            <div className="backdrop-blur-[42px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.2)] h-[58px] rounded-[12px] relative">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Type here..."
                className="absolute inset-0 px-[21px] py-[19px] bg-transparent font-['Onest:Regular',sans-serif] text-[16px] text-white placeholder:text-white/60 outline-none"
              />
            </div>
          </div>

          {/* Age and Sex */}
          <div className="flex gap-[20px]">
            {/* Age */}
            <div className="flex-1">
              <p className="font-['Onest:Medium',sans-serif] font-medium text-[16px] text-white mb-[12px]">
                Age
              </p>
              <div className="backdrop-blur-[42px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.2)] h-[58px] rounded-[12px] relative">
                <select
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="appearance-none w-full h-full px-[21px] bg-transparent font-['Onest:Regular',sans-serif] text-[16px] text-white outline-none cursor-pointer"
                >
                  {Array.from({ length: 83 }, (_, i) => i + 18).map(n => (
                    <option key={n} value={n} className="bg-[#1a1a1a] text-white">{n}</option>
                  ))}
                </select>
                <div className="absolute right-[21px] top-1/2 -translate-y-1/2 pointer-events-none">
                  <ChevronLeft className="w-5 h-5 text-white opacity-80 rotate-[-90deg]" />
                </div>
              </div>
            </div>

            {/* Sex */}
            <div className="flex-1">
              <p className="font-['Onest:Medium',sans-serif] font-medium text-[16px] text-white mb-[12px]">
                Sex
              </p>
              <div className="backdrop-blur-[42px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.2)] h-[58px] rounded-[12px] relative">
                <select
                  value={sex}
                  onChange={(e) => setSex(e.target.value)}
                  className="appearance-none w-full h-full px-[21px] bg-transparent font-['Onest:Regular',sans-serif] text-[16px] text-white outline-none cursor-pointer"
                >
                  <option value="Male" className="bg-[#1a1a1a] text-white">Male</option>
                  <option value="Female" className="bg-[#1a1a1a] text-white">Female</option>
                  <option value="Non-binary" className="bg-[#1a1a1a] text-white">Non-binary</option>
                  <option value="Prefer not to say" className="bg-[#1a1a1a] text-white">Prefer not to say</option>
                </select>
                <div className="absolute right-[21px] top-1/2 -translate-y-1/2 pointer-events-none">
                  <ChevronLeft className="w-5 h-5 text-white opacity-80 rotate-[-90deg]" />
                </div>
              </div>
            </div>
          </div>

          {/* Why are you here section */}
          <div className="mt-[20px]">
            <p className="font-['Onest:Medium',sans-serif] font-medium text-[16px] text-white mb-[12px]">
              Why are you here?
            </p>
            
            <div className="backdrop-blur-[42px] bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.2)] rounded-[12px] p-[20px]">
              {/* Header */}
              <div className="mb-[20px]">
                <p className="font-['Geist:SemiBold',sans-serif] font-semibold text-[16px] tracking-[-0.48px] text-white mb-[3px]">
                  Rank Priorities
                </p>
                <p className="font-['Geist:Regular',sans-serif] font-normal opacity-80 text-[14px] text-white">
                  Drag each category in order of its priority
                </p>
              </div>

              {/* Divider */}
              <div className="h-[1px] bg-white/10 mb-[20px]" />

              {/* Draggable List */}
              <div className="space-y-[12px]">
                {priorities.map((priority, index) => (
                  <div
                    key={priority.id}
                    draggable
                    onDragStart={() => handleDragStart(index)}
                    onDragOver={(e) => handleDragOver(e, index)}
                    onDragEnd={handleDragEnd}
                    className={`flex gap-[12px] items-center cursor-move ${
                      draggedItem === index ? 'opacity-50' : ''
                    }`}
                  >
                    <GripVertical className="w-6 h-6 text-white opacity-60 flex-shrink-0" />
                    <div className="flex-1 backdrop-blur-[42px] bg-[rgba(0,0,0,0.4)] border border-[rgba(255,255,255,0.2)] h-[48px] rounded-[12px] flex items-center justify-between px-[16px]">
                      <p className="font-['Onest:Regular',sans-serif] text-[16px] text-white">
                        {priority.label}
                      </p>
                      <p className="font-['Onest:Bold',sans-serif] font-bold text-[16px] text-white opacity-20">
                        {String(index + 1).padStart(2, '0')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Continue Button */}
          <div className="pt-8 pb-4">
            <button
              onClick={handleContinue}
              disabled={!canContinue}
              className={`w-full h-[60px] bg-gradient-to-r from-[#c391f3] to-[#277fa7] rounded-[80px] flex items-center justify-center ${
                !canContinue ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              <p className="font-['Geist:Bold',sans-serif] font-bold text-[16px] text-center text-white tracking-[-0.48px]">
                Continue To Next Step
              </p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
