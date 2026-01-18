import svgPaths from "./svg-fwh38s51wu";
import imgEllipse320 from "figma:asset/75d2df0105074f408262c45bf8020fe9ce4ecc2c.png";
import imgImage38 from "figma:asset/3522e926620e099e980dede8b0bdf01f4887b5a9.png";

function RightSide() {
  return (
    <div className="absolute h-[11.336px] right-[20.34px] top-[24px] w-[66.662px]" data-name="Right Side">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 66.662 11.3363">
        <g id="Right Side">
          <g id="Battery">
            <path d={svgPaths.p247b20f0} id="Rectangle" opacity="0.35" stroke="var(--stroke-0, white)" />
            <path d={svgPaths.pa5e0900} fill="var(--fill-0, white)" id="Combined Shape" opacity="0.4" />
            <path d={svgPaths.p21e01d80} fill="var(--fill-0, white)" id="Rectangle_2" />
          </g>
          <path clipRule="evenodd" d={svgPaths.p3becb880} fill="var(--fill-0, white)" fillRule="evenodd" id="Wifi" />
          <path clipRule="evenodd" d={svgPaths.p3e2de00} fill="var(--fill-0, white)" fillRule="evenodd" id="Mobile Signal" />
        </g>
      </svg>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents left-[20px] top-[12px]">
      <RightSide />
      <p className="absolute font-['SF_Pro_Display:Bold',sans-serif] leading-[normal] left-[35.5px] not-italic text-[15px] text-center text-white top-[21px] translate-x-[-50%] whitespace-pre">9:41</p>
      <div className="absolute h-[36px] left-1/2 top-[12px] translate-x-[-50%] w-[124px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 124 36">
          <path d={svgPaths.p11a6c500} fill="var(--fill-0, #020617)" id="Rectangle 22859" />
        </svg>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="relative size-[28px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 28">
        <g clipPath="url(#clip0_19_2247)" id="Frame">
          <g id="Vector"></g>
          <path d="M5.83398 14H22.1673" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M15.166 21L22.166 14" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M15.166 7L22.166 14" id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
        <defs>
          <clipPath id="clip0_19_2247">
            <rect fill="white" height="28" width="28" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame20() {
  return (
    <div className="col-1 h-[124px] ml-0 mt-0 relative row-1 w-[149px]">
      <div className="absolute left-[calc(50%-2.23px)] size-[124px] top-1/2 translate-x-[-50%] translate-y-[-50%]">
        <div className="absolute inset-[-75.81%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 312 312">
            <g filter="url(#filter0_f_19_2624)" id="Ellipse 319" opacity="0.6">
              <circle cx="156" cy="156" fill="var(--fill-0, #C391F3)" r="62" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="312" id="filter0_f_19_2624" width="312" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                <feGaussianBlur result="effect1_foregroundBlur_19_2624" stdDeviation="47" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <div className="absolute left-[11.14px] size-[124px] top-0">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 124 124">
          <circle cx="62" cy="62" id="Ellipse 321" r="61" stroke="var(--stroke-0, #C391F3)" strokeWidth="2" />
        </svg>
      </div>
      <div className="absolute left-[calc(50%-1.36px)] size-[114px] top-[5px] translate-x-[-50%]">
        <img alt="" className="block max-w-none size-full" height="114" src={imgEllipse320} width="114" />
      </div>
    </div>
  );
}

function Group1() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid items-[start] justify-items-[start] leading-[0] relative shrink-0">
      <Frame20 />
    </div>
  );
}

function LocationSvgrepoCom() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="location-svgrepo-com (2) 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 14">
        <g id="location-svgrepo-com (2) 1">
          <path d={svgPaths.pac36d00} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[7px] items-center relative shrink-0">
      <LocationSvgrepoCom />
      <p className="font-['Geist:Regular',sans-serif] font-normal leading-[normal] opacity-80 relative shrink-0 text-[14px] text-center text-white whitespace-pre">London, UK</p>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-col gap-[6px] items-center relative shrink-0">
      <p className="font-['Onest:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[24px] text-white whitespace-pre">Hinata hyuga</p>
      <Frame2 />
    </div>
  );
}

function Frame19() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[12px] items-center left-[calc(50%+0.5px)] top-[144px] translate-x-[-50%]">
      <Group1 />
      <Frame5 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g clipPath="url(#clip0_19_2203)" id="Frame" opacity="0.6">
          <g id="Vector"></g>
          <path d={svgPaths.p7b4d900} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
          <path d={svgPaths.pdddf900} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
          <path d={svgPaths.p2fb429c0} id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
          <path d={svgPaths.p14e23080} id="Vector_5" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" />
        </g>
        <defs>
          <clipPath id="clip0_19_2203">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame23() {
  return (
    <div className="content-stretch flex gap-[6px] items-center relative shrink-0">
      <p className="font-['Onest:Regular',sans-serif] font-normal leading-[normal] opacity-60 relative shrink-0 text-[14px] text-white tracking-[-0.42px] whitespace-pre">All Matters</p>
      <Frame1 />
    </div>
  );
}

function Frame22() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full">
      <p className="font-['Onest:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[16px] text-white tracking-[-0.48px] whitespace-pre">Shared Matters</p>
      <Frame23 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="backdrop-blur-[42px] bg-[rgba(255,255,255,0.06)] h-[45px] relative rounded-[92px] shrink-0">
      <div className="content-stretch flex font-['Geist:Regular',sans-serif] font-normal gap-[8px] h-full items-center justify-center overflow-clip px-[16px] py-[14px] relative rounded-[inherit] text-[16px] text-white whitespace-pre">
        <p className="leading-[0px] relative shrink-0">🍎</p>
        <p className="leading-[normal] relative shrink-0 tracking-[-0.32px]">Health</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.2)] border-solid inset-0 pointer-events-none rounded-[92px]" />
    </div>
  );
}

function Frame13() {
  return (
    <div className="backdrop-blur-[42px] bg-[rgba(0,0,0,0.4)] h-[45px] relative rounded-[92px] shrink-0">
      <div className="content-stretch flex font-['Geist:Regular',sans-serif] font-normal gap-[8px] h-full items-center justify-center leading-[normal] overflow-clip px-[16px] py-[14px] relative rounded-[inherit] text-[16px] tracking-[-0.32px] whitespace-pre">
        <p className="relative shrink-0 text-black">💔</p>
        <p className="relative shrink-0 text-white">Heartbreak</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.2)] border-solid inset-0 pointer-events-none rounded-[92px]" />
    </div>
  );
}

function Frame14() {
  return (
    <div className="backdrop-blur-[42px] bg-[rgba(0,0,0,0.4)] h-[45px] relative rounded-[92px] shrink-0">
      <div className="content-stretch flex gap-[8px] h-full items-center justify-center overflow-clip px-[16px] py-[14px] relative rounded-[inherit]">
        <div className="relative shrink-0 size-[15px]" data-name="image 38">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage38} />
        </div>
        <p className="font-['Geist:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[16px] text-white tracking-[-0.32px] whitespace-pre">Loneliness</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.2)] border-solid inset-0 pointer-events-none rounded-[92px]" />
    </div>
  );
}

function Frame15() {
  return (
    <div className="backdrop-blur-[42px] bg-[rgba(0,0,0,0.4)] h-[45px] relative rounded-[92px] shrink-0">
      <div className="content-stretch flex font-['Geist:Regular',sans-serif] font-normal gap-[8px] h-full items-center justify-center leading-[normal] overflow-clip px-[16px] py-[14px] relative rounded-[inherit] text-[16px] tracking-[-0.32px] whitespace-pre">
        <p className="relative shrink-0 text-black">😒</p>
        <p className="relative shrink-0 text-white">Abuse</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.2)] border-solid inset-0 pointer-events-none rounded-[92px]" />
    </div>
  );
}

function Frame11() {
  return (
    <div className="backdrop-blur-[42px] bg-[rgba(255,255,255,0.06)] h-[45px] relative rounded-[92px] shrink-0">
      <div className="content-stretch flex font-['Geist:Regular',sans-serif] font-normal gap-[8px] h-full items-center justify-center overflow-clip px-[16px] py-[14px] relative rounded-[inherit] text-[16px] whitespace-pre">
        <p className="leading-[0px] relative shrink-0 text-black">🍛</p>
        <p className="leading-[normal] relative shrink-0 text-white tracking-[-0.32px]">Culture</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.2)] border-solid inset-0 pointer-events-none rounded-[92px]" />
    </div>
  );
}

function Frame7() {
  return (
    <div className="backdrop-blur-[42px] bg-[rgba(255,255,255,0.06)] h-[45px] relative rounded-[92px] shrink-0">
      <div className="content-stretch flex font-['Geist:Regular',sans-serif] font-normal gap-[8px] h-full items-center justify-center overflow-clip px-[16px] py-[14px] relative rounded-[inherit] text-[16px] whitespace-pre">
        <p className="leading-[0px] relative shrink-0 text-black">🤖</p>
        <p className="leading-[normal] relative shrink-0 text-white tracking-[-0.32px]">Technology</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.2)] border-solid inset-0 pointer-events-none rounded-[92px]" />
    </div>
  );
}

function Frame12() {
  return (
    <div className="backdrop-blur-[42px] bg-[rgba(0,0,0,0.4)] h-[45px] relative rounded-[92px] shrink-0">
      <div className="content-stretch flex font-['Geist:Regular',sans-serif] font-normal gap-[8px] h-full items-center justify-center leading-[normal] overflow-clip px-[16px] py-[14px] relative rounded-[inherit] text-[16px] tracking-[-0.32px] whitespace-pre">
        <p className="relative shrink-0 text-black">🚬</p>
        <p className="relative shrink-0 text-white">Addiction</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.2)] border-solid inset-0 pointer-events-none rounded-[92px]" />
    </div>
  );
}

function Frame9() {
  return (
    <div className="backdrop-blur-[42px] bg-[rgba(255,255,255,0.06)] h-[45px] relative rounded-[92px] shrink-0">
      <div className="content-stretch flex font-['Geist:Regular',sans-serif] font-normal gap-[8px] h-full items-center justify-center overflow-clip px-[16px] py-[14px] relative rounded-[inherit] text-[16px] whitespace-pre">
        <p className="leading-[0px] relative shrink-0 text-black">🎨</p>
        <p className="leading-[normal] relative shrink-0 text-white tracking-[-0.32px]">Arts</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.2)] border-solid inset-0 pointer-events-none rounded-[92px]" />
    </div>
  );
}

function Frame16() {
  return (
    <div className="backdrop-blur-[42px] bg-[rgba(0,0,0,0.4)] h-[45px] relative rounded-[92px] shrink-0">
      <div className="content-stretch flex font-['Geist:Regular',sans-serif] font-normal gap-[8px] h-full items-center justify-center leading-[normal] overflow-clip px-[16px] py-[14px] relative rounded-[inherit] text-[16px] tracking-[-0.32px] whitespace-pre">
        <p className="relative shrink-0 text-black">❓</p>
        <p className="relative shrink-0 text-white">Identity</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.2)] border-solid inset-0 pointer-events-none rounded-[92px]" />
    </div>
  );
}

function Frame10() {
  return (
    <div className="backdrop-blur-[42px] bg-[rgba(255,255,255,0.06)] h-[45px] relative rounded-[92px] shrink-0">
      <div className="content-stretch flex font-['Geist:Regular',sans-serif] font-normal gap-[8px] h-full items-center justify-center overflow-clip px-[16px] py-[14px] relative rounded-[inherit] text-[16px] whitespace-pre">
        <p className="leading-[0px] relative shrink-0 text-black">✈️</p>
        <p className="leading-[normal] relative shrink-0 text-white tracking-[-0.32px]">Travel</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.2)] border-solid inset-0 pointer-events-none rounded-[92px]" />
    </div>
  );
}

function Frame17() {
  return (
    <div className="backdrop-blur-[42px] bg-[rgba(0,0,0,0.4)] h-[45px] relative rounded-[92px] shrink-0">
      <div className="content-stretch flex font-['Geist:Regular',sans-serif] font-normal gap-[8px] h-full items-center justify-center leading-[normal] overflow-clip px-[16px] py-[14px] relative rounded-[inherit] text-[16px] tracking-[-0.32px] whitespace-pre">
        <p className="relative shrink-0 text-black">😟</p>
        <p className="relative shrink-0 text-white">Anxiety</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.2)] border-solid inset-0 pointer-events-none rounded-[92px]" />
    </div>
  );
}

function Frame8() {
  return (
    <div className="backdrop-blur-[42px] bg-[rgba(255,255,255,0.06)] h-[45px] relative rounded-[92px] shrink-0">
      <div className="content-stretch flex font-['Geist:Regular',sans-serif] font-normal gap-[8px] h-full items-center justify-center overflow-clip px-[16px] py-[14px] relative rounded-[inherit] text-[16px] whitespace-pre">
        <p className="leading-[0px] relative shrink-0 text-[#040404]">🎵</p>
        <p className="leading-[normal] relative shrink-0 text-white tracking-[-0.32px]">Music</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.2)] border-solid inset-0 pointer-events-none rounded-[92px]" />
    </div>
  );
}

function Frame18() {
  return (
    <div className="backdrop-blur-[42px] bg-[rgba(0,0,0,0.4)] h-[45px] relative rounded-[92px] shrink-0">
      <div className="content-stretch flex font-['Geist:Regular',sans-serif] font-normal gap-[8px] h-full items-center justify-center leading-[normal] overflow-clip px-[16px] py-[14px] relative rounded-[inherit] text-[16px] tracking-[-0.32px] whitespace-pre">
        <p className="relative shrink-0 text-black">🗡️</p>
        <p className="relative shrink-0 text-white">Betrayal</p>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.2)] border-solid inset-0 pointer-events-none rounded-[92px]" />
    </div>
  );
}

function Frame24() {
  return (
    <div className="content-start flex flex-wrap gap-[10px] items-start relative shrink-0 w-[374px]">
      <Frame6 />
      <Frame13 />
      <Frame14 />
      <Frame15 />
      <Frame11 />
      <Frame7 />
      <Frame12 />
      <Frame9 />
      <Frame16 />
      <Frame10 />
      <Frame17 />
      <Frame8 />
      <Frame18 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full">
      <Frame22 />
      <Frame24 />
    </div>
  );
}

function Frame21() {
  return (
    <div className="absolute backdrop-blur-[42px] bg-[rgba(255,255,255,0.06)] content-stretch flex flex-col items-start left-[11px] p-[16px] rounded-[12px] top-[355px] w-[408px]">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.2)] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <Frame3 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="absolute bg-gradient-to-r bottom-[28px] content-stretch flex from-[#c391f3] h-[60px] items-center justify-center left-1/2 px-[40px] py-[20px] rounded-[80px] to-[#277fa7] translate-x-[-50%] w-[388px]">
      <p className="font-['Geist:Bold',sans-serif] font-bold leading-[normal] relative shrink-0 text-[16px] text-center text-white tracking-[-0.48px] whitespace-pre" dir="auto">
        Leave a review
      </p>
    </div>
  );
}

export default function IPhone1415ProMax() {
  return (
    <div className="bg-black relative size-full" data-name="iPhone 14 & 15 Pro Max - 554">
      <div className="absolute flex h-[195.363px] items-center justify-center left-[171px] top-[600px] w-[626.238px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
        <div className="flex-none rotate-[9.91deg]">
          <div className="h-[90px] relative w-[620px]">
            <div className="absolute inset-[-104.44%_-15.16%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 808 278">
                <g filter="url(#filter0_f_19_2275)" id="Ellipse 13" opacity="0.2">
                  <ellipse cx="404" cy="139" fill="var(--fill-0, #C391F3)" rx="310" ry="45" />
                </g>
                <defs>
                  <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="278" id="filter0_f_19_2275" width="808" x="0" y="0">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                    <feGaussianBlur result="effect1_foregroundBlur_19_2275" stdDeviation="47" />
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
                <g filter="url(#filter0_f_19_2265)" id="Ellipse 14" opacity="0.2">
                  <ellipse cx="464" cy="230.193" fill="var(--fill-0, #277FA7)" rx="310" ry="76.1926" />
                </g>
                <defs>
                  <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="460.385" id="filter0_f_19_2265" width="928" x="0" y="0">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                    <feGaussianBlur result="effect1_foregroundBlur_19_2265" stdDeviation="77" />
                  </filter>
                </defs>
              </svg>
            </div>
          </div>
        </div>
      </div>
      <Group />
      <div className="absolute flex items-center justify-center left-[16px] size-[28px] top-[64px]">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <Frame />
        </div>
      </div>
      <p className="absolute font-['Onest:Medium',sans-serif] font-medium leading-[normal] left-[calc(50%-81px)] text-[16px] text-white top-[68px] whitespace-pre">Connection Summary</p>
      <div className="absolute h-0 left-0 top-[108px] w-[430px]">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 430 1">
            <line id="Line 3" stroke="var(--stroke-0, white)" strokeOpacity="0.2" x2="430" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <Frame19 />
      <Frame21 />
      <Frame4 />
    </div>
  );
}