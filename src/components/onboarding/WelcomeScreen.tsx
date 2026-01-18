import { Logo } from '../Logo';

type WelcomeScreenProps = {
  onContinue: () => void;
};

export function WelcomeScreen({ onContinue }: WelcomeScreenProps) {
  const handleClick = () => {
    console.log('Get Started clicked');
    onContinue();
  };

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-between px-5 py-12 relative overflow-hidden">
      {/* Background gradient ellipses - matching Figma */}
      <div className="absolute flex h-[195.363px] items-center justify-center left-[171px] top-[600px] w-[626.238px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[9.91deg]">
          <div className="h-[90px] relative w-[620px]">
            <div className="absolute inset-[-104.44%_-15.16%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 808 278">
                <g filter="url(#filter0_f_welcome_1)" id="Ellipse 13" opacity="0.2">
                  <ellipse cx="404" cy="139" fill="#C391F3" rx="310" ry="45" />
                </g>
                <defs>
                  <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="278" id="filter0_f_welcome_1" width="808" x="0" y="0">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                    <feGaussianBlur result="effect1_foregroundBlur_welcome_1" stdDeviation="47" />
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute flex h-[628.204px] items-center justify-center left-[-168px] top-[162px] w-[392.164px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[294.088deg]">
          <div className="h-[152.385px] relative w-[620px]">
            <div className="absolute inset-[-101.06%_-24.84%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 928 460.385">
                <g filter="url(#filter0_f_welcome_2)" id="Ellipse 14" opacity="0.2">
                  <ellipse cx="464" cy="230.193" fill="#277FA7" rx="310" ry="76.1926" />
                </g>
                <defs>
                  <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="460.385" id="filter0_f_welcome_2" width="928" x="0" y="0">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                    <feGaussianBlur result="effect1_foregroundBlur_welcome_2" stdDeviation="77" />
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Content - relative z-10 to be above gradients */}
      <div className="relative z-10 w-full max-w-[430px] mx-auto flex flex-col items-center justify-center flex-1">
        {/* Top Text */}
        <div className="flex flex-col items-center gap-3 text-center text-white mb-12">
          <p className="font-light text-sm tracking-wide opacity-70 uppercase" style={{ letterSpacing: '0.15em' }}>
            Welcome to
          </p>
          <p className="font-bold text-[40px] leading-[46px] tracking-tight uppercase text-white" style={{ fontFamily: 'system-ui, -apple-system, sans-serif', letterSpacing: '-0.02em' }}>
            the CALL IT LIFE project
          </p>
        </div>

        {/* DNA Logo - Large and centered */}
        <div className="flex items-center justify-center w-full my-auto -mt-8">
          {/* Gradient circular border */}
          <div className="relative p-1 rounded-full" style={{
            background: 'linear-gradient(135deg, #C391F3 0%, #5B8FD9 50%, #3FB8AF 100%)'
          }}>
            {/* Inner dark background */}
            <div className="rounded-full p-4 flex items-center justify-center" style={{
              background: 'radial-gradient(circle at center, rgba(45, 68, 97, 0.8) 0%, rgba(15, 20, 25, 0.95) 70%)',
              backdropFilter: 'blur(20px)'
            }}>
              <div className="w-32 h-32 flex items-center justify-center">
                <div className="transform scale-[1.4]">
                  <Logo size="lg" showText={false} />
                </div>
              </div>
            </div>
            
            {/* Enhanced outer glow */}
            <div 
              className="absolute inset-0 rounded-full opacity-30 blur-2xl pointer-events-none -z-10"
              style={{
                background: 'radial-gradient(circle, #C391F3 0%, #3FB8AF 50%, transparent 70%)'
              }}
            />
          </div>
        </div>
      </div>

      {/* Bottom Card - Fixed to bottom */}
      <div className="relative z-10 w-full max-w-[430px] mx-auto">
        <div className="backdrop-blur-[42px] bg-[rgba(255,255,255,0.1)] rounded-[20px] p-6 pt-[25px] pb-4 flex flex-col gap-8 items-center">
          {/* Content */}
          <div className="flex flex-col gap-3 items-center text-center text-white w-full max-w-[317px]">
            <p className="font-bold text-[32px] leading-[36px] tracking-tight" style={{ letterSpacing: '-0.01em' }}>
              Connect beyond surface
            </p>
            <p className="font-light text-base tracking-normal opacity-90 w-[262px]">
              Meet people through shared passions & struggles
            </p>
          </div>

          {/* Button */}
          <button
            onClick={handleClick}
            className="w-full h-[60px] bg-gradient-to-r from-[#c391f3] to-[#277fa7] rounded-[80px] flex items-center justify-center"
          >
            <span className="font-semibold text-base text-center text-white tracking-wide uppercase" style={{ letterSpacing: '0.05em' }}>
              Get Started
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}