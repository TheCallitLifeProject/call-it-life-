import svgPaths from "./svg-l021b7y1s8";
import imgEllipse7 from "figma:asset/168c334efa5796f2be78dc2125f66c67971c9a3a.png";
import imgEllipse8 from "figma:asset/ff67ee17c51842a3614ad2446cc5df547bc1fdcb.png";
import imgEllipse9 from "figma:asset/2d63939f8f199d4758ff989073a359b0a34593bc.png";
import imgEllipse10 from "figma:asset/52f7e057f743560d7f5b968641bad9d818291059.png";
import imgEllipse11 from "figma:asset/84d7c86f0c2103cb197fb83f19d6f26d88e7568f.png";
import imgEllipse12 from "figma:asset/e948f430667f5c175f3034b8dd9daf26e52617bd.png";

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

function Group8() {
  return (
    <div className="absolute contents left-[21px] top-[12px]">
      <RightSide />
      <p className="absolute font-['Onest:Regular',sans-serif] font-normal leading-[normal] left-[35.5px] text-[15px] text-center text-white top-[21px] translate-x-[-50%] whitespace-pre">9:41</p>
      <div className="absolute h-[36px] left-1/2 top-[12px] translate-x-[-50%] w-[124px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 124 36">
          <path d={svgPaths.p11a6c500} fill="var(--fill-0, #020617)" id="Rectangle 22859" />
        </svg>
      </div>
    </div>
  );
}

function Group9() {
  return (
    <div className="absolute inset-[25.02%_82.54%_73.92%_15.18%]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.83871 9.83871">
        <g id="Group 1171275700">
          <circle cx="4.91935" cy="4.91935" fill="var(--fill-0, #4ADE80)" id="Ellipse 1626" r="4.25269" stroke="var(--stroke-0, #020506)" strokeWidth="1.33333" />
          <g clipPath="url(#clip0_19_2994)" id="Frame">
            <g id="Vector"></g>
          </g>
        </g>
        <defs>
          <clipPath id="clip0_19_2994">
            <rect fill="white" height="7.87097" transform="translate(0.983416 0.983873)" width="7.87097" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Group25() {
  return (
    <div className="absolute contents inset-[19.85%_81.16%_73.61%_4.65%]">
      <div className="absolute inset-[19.85%_81.16%_73.61%_4.65%]">
        <img alt="" className="block max-w-none size-full" height="61" src={imgEllipse7} width="61" />
      </div>
      <Group9 />
    </div>
  );
}

function Frame15() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7px] items-start leading-[normal] left-[calc(50%+5.5px)] top-[calc(50%-250.5px)] translate-x-[-50%] translate-y-[-50%] whitespace-pre">
      <p className="font-['Onest:Bold',sans-serif] font-bold relative shrink-0 text-[16px] text-white">Jane Cooper</p>
      <p className="font-['Onest:Regular',sans-serif] font-normal relative shrink-0 text-[#7f7f7f] text-[14px]">{`Hey There what's up? is everything a...`}</p>
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute inset-[23.39%_4.65%_74.57%_90.93%]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 19">
        <g clipPath="url(#clip0_19_3007)" id="Frame">
          <g id="Vector"></g>
          <path d={svgPaths.p34a0e900} id="Vector_2" stroke="var(--stroke-0, #22C55E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.58333" />
          <path d={svgPaths.p3d9f5580} id="Vector_3" stroke="var(--stroke-0, #22C55E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.58333" />
        </g>
        <defs>
          <clipPath id="clip0_19_3007">
            <rect fill="white" height="19" width="19" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Group11() {
  return (
    <div className="absolute contents inset-[20.82%_4.65%_74.57%_87.44%]">
      <p className="absolute font-['Onest:Regular',sans-serif] font-normal inset-[20.82%_4.65%_77.58%_87.44%] leading-[normal] text-[12px] text-right text-white whitespace-pre">04:43</p>
      <Frame />
    </div>
  );
}

function Group26() {
  return (
    <div className="absolute contents left-[93.5px] top-[193px]">
      <Frame15 />
      <Group11 />
    </div>
  );
}

function Group27() {
  return (
    <div className="absolute contents left-[20px] top-[185px]">
      <Group25 />
      <Group26 />
    </div>
  );
}

function Group10() {
  return (
    <div className="absolute inset-[34.25%_149.05%_64.69%_-51.34%]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.83871 9.83871">
        <g id="Group 1171275700">
          <circle cx="4.91935" cy="4.91935" fill="var(--fill-0, #4ADE80)" id="Ellipse 1626" r="4.25269" stroke="var(--stroke-0, white)" strokeWidth="1.33333" />
          <g clipPath="url(#clip0_19_2989)" id="Frame">
            <g id="Vector"></g>
          </g>
        </g>
        <defs>
          <clipPath id="clip0_19_2989">
            <rect fill="white" height="7.87097" transform="translate(0.983416 0.983863)" width="7.87097" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Group28() {
  return (
    <div className="absolute contents inset-[29.08%_147.67%_64.38%_-61.86%]">
      <div className="absolute inset-[29.08%_147.67%_64.38%_-61.86%]">
        <img alt="" className="block max-w-none size-full" height="61" src={imgEllipse8} width="61" />
      </div>
      <Group10 />
    </div>
  );
}

function Frame16() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7px] items-start leading-[normal] left-[calc(50%-280.5px)] top-[calc(50%-164.5px)] translate-x-[-50%] translate-y-[-50%] whitespace-pre">
      <p className="font-['Onest:Bold',sans-serif] font-bold relative shrink-0 text-[16px] text-white">Eleanor Pena</p>
      <p className="font-['Onest:Regular',sans-serif] font-normal relative shrink-0 text-[#7f7f7f] text-[14px]">{`Hey There what's up? is everything a...`}</p>
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute inset-[32.62%_71.16%_65.34%_24.42%]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 19">
        <g clipPath="url(#clip0_19_3007)" id="Frame">
          <g id="Vector"></g>
          <path d={svgPaths.p34a0e900} id="Vector_2" stroke="var(--stroke-0, #22C55E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.58333" />
          <path d={svgPaths.p3d9f5580} id="Vector_3" stroke="var(--stroke-0, #22C55E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.58333" />
        </g>
        <defs>
          <clipPath id="clip0_19_3007">
            <rect fill="white" height="19" width="19" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Group12() {
  return (
    <div className="absolute contents inset-[30.04%_71.16%_65.34%_20.93%]">
      <p className="absolute font-['Onest:Regular',sans-serif] font-normal inset-[30.04%_71.16%_68.35%_20.93%] leading-[normal] text-[12px] text-right text-white whitespace-pre">04:43</p>
      <Frame1 />
    </div>
  );
}

function Group29() {
  return (
    <div className="absolute contents left-[-192.5px] top-[279px]">
      <Frame16 />
      <Group12 />
    </div>
  );
}

function Group30() {
  return (
    <div className="absolute contents left-[-266px] top-[271px]">
      <Group28 />
      <Group29 />
    </div>
  );
}

function Group13() {
  return (
    <div className="absolute inset-[43.69%_82.54%_55.25%_15.18%]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.83871 9.83871">
        <g id="Group 1171275700">
          <circle cx="4.91935" cy="4.91935" fill="var(--fill-0, #4ADE80)" id="Ellipse 1626" r="4.25269" stroke="var(--stroke-0, #020506)" strokeWidth="1.33333" />
          <g clipPath="url(#clip0_19_2975)" id="Frame">
            <g id="Vector"></g>
          </g>
        </g>
        <defs>
          <clipPath id="clip0_19_2975">
            <rect fill="white" height="7.87097" transform="translate(0.983416 0.983869)" width="7.87097" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Group38() {
  return (
    <div className="absolute contents inset-[38.52%_81.16%_54.94%_4.65%]">
      <div className="absolute inset-[38.52%_81.16%_54.94%_4.65%]">
        <img alt="" className="block max-w-none size-full" height="61" src={imgEllipse9} width="61" />
      </div>
      <Group13 />
    </div>
  );
}

function Frame17() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[5px] items-start leading-[normal] left-[calc(50%-0.5px)] top-[calc(50%-75.5px)] translate-x-[-50%] translate-y-[-50%] whitespace-pre">
      <p className="font-['Onest:Bold',sans-serif] font-bold relative shrink-0 text-[16px] text-white">Wade Warren</p>
      <p className="font-['Onest:Regular',sans-serif] font-normal relative shrink-0 text-[#c391f3] text-[14px] tracking-[-0.28px]">{`Hey There what's up? is everything a...`}</p>
    </div>
  );
}

function Group16() {
  return (
    <div className="absolute contents inset-0">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 19">
        <circle cx="9.5" cy="9.5" fill="var(--fill-0, #C391F3)" id="Ellipse 1627" r="9.5" />
      </svg>
      <p className="absolute capitalize font-['Onest:Bold',sans-serif] font-bold inset-[15.79%_31.58%_15.79%_36.84%] leading-[normal] text-[10px] text-center text-white whitespace-pre">2</p>
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute left-1/2 overflow-clip size-[19px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Vector"></g>
      </svg>
      <div className="absolute inset-[29.17%_8.33%_29.17%_29.17%]" data-name="Vector">
        <div className="absolute inset-[-10%_-6.67%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.4583 9.5">
            <path d={svgPaths.p36472c00} id="Vector" stroke="var(--stroke-0, #52525B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.58333" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[29.17%_29.17%_29.17%_8.33%]" data-name="Vector">
        <div className="absolute inset-[-10%_-6.67%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.4583 9.5">
            <path d={svgPaths.p5847500} id="Vector" stroke="var(--stroke-0, #52525B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.58333" />
          </svg>
        </div>
      </div>
      <Group16 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="absolute inset-[41.95%_4.65%_56.01%_90.93%] overflow-clip" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Vector"></g>
      </svg>
      <Frame2 />
    </div>
  );
}

function Group32() {
  return (
    <div className="absolute contents left-[93px] top-[368px]">
      <Frame17 />
      <p className="absolute font-['Onest:Regular',sans-serif] font-normal inset-[39.48%_4.65%_58.91%_87.44%] leading-[normal] text-[12px] text-right text-white whitespace-pre">04:43</p>
      <Frame3 />
    </div>
  );
}

function Group31() {
  return (
    <div className="absolute contents left-[20px] top-[359px]">
      <Group38 />
      <Group32 />
    </div>
  );
}

function Group14() {
  return (
    <div className="absolute inset-[53.78%_82.54%_45.17%_15.18%]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.83871 9.83871">
        <g id="Group 1171275700">
          <circle cx="4.91935" cy="4.91935" fill="var(--fill-0, #4ADE80)" id="Ellipse 1626" r="4.25269" stroke="var(--stroke-0, #020506)" strokeWidth="1.33333" />
          <g clipPath="url(#clip0_19_2970)" id="Frame">
            <g id="Vector"></g>
          </g>
        </g>
        <defs>
          <clipPath id="clip0_19_2970">
            <rect fill="white" height="7.87097" transform="translate(0.983416 0.983863)" width="7.87097" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Group39() {
  return (
    <div className="absolute contents inset-[48.61%_81.16%_44.85%_4.65%]">
      <div className="absolute inset-[48.61%_81.16%_44.85%_4.65%]">
        <img alt="" className="block max-w-none size-full" height="61" src={imgEllipse10} width="61" />
      </div>
      <Group14 />
    </div>
  );
}

function Frame18() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7px] items-start leading-[normal] left-[calc(50%+5.5px)] top-[calc(50%+17.5px)] translate-x-[-50%] translate-y-[-50%] whitespace-pre">
      <p className="font-['Onest:Bold',sans-serif] font-bold relative shrink-0 text-[16px] text-white">Darrell Steward</p>
      <p className="font-['Onest:Regular',sans-serif] font-normal relative shrink-0 text-[#7f7f7f] text-[14px]">{`Hey There what's up? is everything a...`}</p>
    </div>
  );
}

function Frame4() {
  return (
    <div className="absolute inset-[52.15%_4.65%_45.82%_90.93%]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 19">
        <g clipPath="url(#clip0_19_3007)" id="Frame">
          <g id="Vector"></g>
          <path d={svgPaths.p34a0e900} id="Vector_2" stroke="var(--stroke-0, #22C55E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.58333" />
          <path d={svgPaths.p3d9f5580} id="Vector_3" stroke="var(--stroke-0, #22C55E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.58333" />
        </g>
        <defs>
          <clipPath id="clip0_19_3007">
            <rect fill="white" height="19" width="19" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Group15() {
  return (
    <div className="absolute contents inset-[49.57%_4.65%_45.82%_87.44%]">
      <p className="absolute font-['Onest:Regular',sans-serif] font-normal inset-[49.57%_4.65%_48.82%_87.44%] leading-[normal] text-[12px] text-right text-white whitespace-pre">04:43</p>
      <Frame4 />
    </div>
  );
}

function Group40() {
  return (
    <div className="absolute contents left-[93.5px] top-[461px]">
      <Frame18 />
      <Group15 />
    </div>
  );
}

function Group36() {
  return (
    <div className="absolute contents left-[20px] top-[453px]">
      <Group39 />
      <Group40 />
    </div>
  );
}

function Group17() {
  return (
    <div className="absolute inset-[63.86%_82.54%_35.08%_15.18%]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.83871 9.83871">
        <g id="Group 1171275700">
          <circle cx="4.91935" cy="4.91935" fill="var(--fill-0, #4ADE80)" id="Ellipse 1626" r="4.25269" stroke="var(--stroke-0, #020506)" strokeWidth="1.33333" />
          <g clipPath="url(#clip0_19_2975)" id="Frame">
            <g id="Vector"></g>
          </g>
        </g>
        <defs>
          <clipPath id="clip0_19_2975">
            <rect fill="white" height="7.87097" transform="translate(0.983416 0.983869)" width="7.87097" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Group41() {
  return (
    <div className="absolute contents inset-[58.69%_81.16%_34.76%_4.65%]">
      <div className="absolute inset-[58.69%_81.16%_34.76%_4.65%]">
        <img alt="" className="block max-w-none size-full" height="61" src={imgEllipse11} width="61" />
      </div>
      <Group17 />
    </div>
  );
}

function Frame19() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[5px] items-start leading-[normal] left-[calc(50%-0.5px)] top-[calc(50%+112.5px)] translate-x-[-50%] translate-y-[-50%] whitespace-pre">
      <p className="font-['Onest:Bold',sans-serif] font-bold relative shrink-0 text-[16px] text-white">Ronald Richards</p>
      <p className="font-['Onest:Regular',sans-serif] font-normal relative shrink-0 text-[#c391f3] text-[14px] tracking-[-0.28px]">{`Hey There what's up? is everything a...`}</p>
    </div>
  );
}

function Group18() {
  return (
    <div className="absolute contents inset-0">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 19">
        <circle cx="9.5" cy="9.5" fill="var(--fill-0, #C391F3)" id="Ellipse 1627" r="9.5" />
      </svg>
      <p className="absolute capitalize font-['Onest:Bold',sans-serif] font-bold inset-[15.79%_31.58%_15.79%_36.84%] leading-[normal] text-[10px] text-center text-white whitespace-pre">2</p>
    </div>
  );
}

function Frame5() {
  return (
    <div className="absolute left-1/2 overflow-clip size-[19px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Vector"></g>
      </svg>
      <div className="absolute inset-[29.17%_8.33%_29.17%_29.17%]" data-name="Vector">
        <div className="absolute inset-[-10%_-6.67%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.4583 9.5">
            <path d={svgPaths.p36472c00} id="Vector" stroke="var(--stroke-0, #52525B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.58333" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[29.17%_29.17%_29.17%_8.33%]" data-name="Vector">
        <div className="absolute inset-[-10%_-6.67%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.4583 9.5">
            <path d={svgPaths.p5847500} id="Vector" stroke="var(--stroke-0, #52525B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.58333" />
          </svg>
        </div>
      </div>
      <Group18 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="absolute inset-[62.12%_4.65%_35.84%_90.93%] overflow-clip" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Vector"></g>
      </svg>
      <Frame5 />
    </div>
  );
}

function Group42() {
  return (
    <div className="absolute contents left-[93px] top-[556px]">
      <Frame19 />
      <p className="absolute font-['Onest:Regular',sans-serif] font-normal inset-[59.66%_4.65%_38.73%_87.44%] leading-[normal] text-[12px] text-right text-white whitespace-pre">04:43</p>
      <Frame6 />
    </div>
  );
}

function Group33() {
  return (
    <div className="absolute contents left-[20px] top-[547px]">
      <Group41 />
      <Group42 />
    </div>
  );
}

function Group19() {
  return (
    <div className="absolute inset-[73.95%_82.54%_24.99%_15.18%]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.83871 9.83871">
        <g id="Group 1171275700">
          <circle cx="4.91935" cy="4.91935" fill="var(--fill-0, #4ADE80)" id="Ellipse 1626" r="4.25269" stroke="var(--stroke-0, #020506)" strokeWidth="1.33333" />
          <g clipPath="url(#clip0_19_2970)" id="Frame">
            <g id="Vector"></g>
          </g>
        </g>
        <defs>
          <clipPath id="clip0_19_2970">
            <rect fill="white" height="7.87097" transform="translate(0.983416 0.983863)" width="7.87097" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Group43() {
  return (
    <div className="absolute contents inset-[68.78%_81.16%_24.68%_4.65%]">
      <div className="absolute inset-[68.78%_81.16%_24.68%_4.65%]">
        <img alt="" className="block max-w-none size-full" height="61" src={imgEllipse12} width="61" />
      </div>
      <Group19 />
    </div>
  );
}

function Frame20() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[7px] items-start leading-[normal] left-[calc(50%+5.5px)] top-[calc(50%+205.5px)] translate-x-[-50%] translate-y-[-50%] whitespace-pre">
      <p className="font-['Onest:Bold',sans-serif] font-bold relative shrink-0 text-[16px] text-white">Albert Flores</p>
      <p className="font-['Onest:Regular',sans-serif] font-normal relative shrink-0 text-[#7f7f7f] text-[14px]">{`Hey There what's up? is everything a...`}</p>
    </div>
  );
}

function Frame7() {
  return (
    <div className="absolute inset-[72.32%_4.65%_25.64%_90.93%]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 19">
        <g clipPath="url(#clip0_19_3007)" id="Frame">
          <g id="Vector"></g>
          <path d={svgPaths.p34a0e900} id="Vector_2" stroke="var(--stroke-0, #22C55E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.58333" />
          <path d={svgPaths.p3d9f5580} id="Vector_3" stroke="var(--stroke-0, #22C55E)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.58333" />
        </g>
        <defs>
          <clipPath id="clip0_19_3007">
            <rect fill="white" height="19" width="19" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Group20() {
  return (
    <div className="absolute contents inset-[69.74%_4.65%_25.64%_87.44%]">
      <p className="absolute font-['Onest:Regular',sans-serif] font-normal inset-[69.74%_4.65%_28.65%_87.44%] leading-[normal] text-[12px] text-right text-white whitespace-pre">04:43</p>
      <Frame7 />
    </div>
  );
}

function Group44() {
  return (
    <div className="absolute contents left-[93.5px] top-[649px]">
      <Frame20 />
      <Group20 />
    </div>
  );
}

function Group37() {
  return (
    <div className="absolute contents left-[20px] top-[641px]">
      <Group43 />
      <Group44 />
    </div>
  );
}

function Group21() {
  return (
    <div className="absolute inset-[84.04%_82.54%_14.91%_15.18%]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.83871 9.83871">
        <g id="Group 1171275700">
          <circle cx="4.91935" cy="4.91935" fill="var(--fill-0, #4ADE80)" id="Ellipse 1626" r="4.25269" stroke="var(--stroke-0, #020506)" strokeWidth="1.33333" />
          <g clipPath="url(#clip0_19_2975)" id="Frame">
            <g id="Vector"></g>
          </g>
        </g>
        <defs>
          <clipPath id="clip0_19_2975">
            <rect fill="white" height="7.87097" transform="translate(0.983416 0.983869)" width="7.87097" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Group45() {
  return (
    <div className="absolute contents inset-[78.86%_81.16%_14.59%_4.65%]">
      <div className="absolute inset-[78.86%_81.16%_14.59%_4.65%]">
        <img alt="" className="block max-w-none size-full" height="61" src={imgEllipse7} width="61" />
      </div>
      <Group21 />
    </div>
  );
}

function Frame21() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[5px] items-start leading-[normal] left-[calc(50%-0.5px)] top-[calc(50%+300.5px)] translate-x-[-50%] translate-y-[-50%] whitespace-pre">
      <p className="font-['Onest:Bold',sans-serif] font-bold relative shrink-0 text-[16px] text-white">Jane Cooper</p>
      <p className="font-['Onest:Regular',sans-serif] font-normal relative shrink-0 text-[#c391f3] text-[14px] tracking-[-0.28px]">{`Hey There what's up? is everything a...`}</p>
    </div>
  );
}

function Group22() {
  return (
    <div className="absolute contents inset-0">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 19">
        <circle cx="9.5" cy="9.5" fill="var(--fill-0, #C391F3)" id="Ellipse 1627" r="9.5" />
      </svg>
      <p className="absolute capitalize font-['Onest:Bold',sans-serif] font-bold inset-[15.79%_31.58%_15.79%_36.84%] leading-[normal] text-[10px] text-center text-white whitespace-pre">2</p>
    </div>
  );
}

function Frame8() {
  return (
    <div className="absolute left-1/2 overflow-clip size-[19px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Vector"></g>
      </svg>
      <div className="absolute inset-[29.17%_8.33%_29.17%_29.17%]" data-name="Vector">
        <div className="absolute inset-[-10%_-6.67%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.4583 9.5">
            <path d={svgPaths.p36472c00} id="Vector" stroke="var(--stroke-0, #52525B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.58333" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[29.17%_29.17%_29.17%_8.33%]" data-name="Vector">
        <div className="absolute inset-[-10%_-6.67%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.4583 9.5">
            <path d={svgPaths.p5847500} id="Vector" stroke="var(--stroke-0, #52525B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.58333" />
          </svg>
        </div>
      </div>
      <Group22 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="absolute inset-[82.3%_4.65%_15.67%_90.93%] overflow-clip" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Vector"></g>
      </svg>
      <Frame8 />
    </div>
  );
}

function Group46() {
  return (
    <div className="absolute contents left-[93px] top-[744px]">
      <Frame21 />
      <p className="absolute font-['Onest:Regular',sans-serif] font-normal inset-[79.83%_4.65%_18.56%_87.44%] leading-[normal] text-[12px] text-right text-white whitespace-pre">04:43</p>
      <Frame9 />
    </div>
  );
}

function Group34() {
  return (
    <div className="absolute contents left-[20px] top-[735px]">
      <Group45 />
      <Group46 />
    </div>
  );
}

function Group23() {
  return (
    <div className="absolute inset-[94.23%_82.54%_4.72%_15.18%]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.83871 9.83871">
        <g id="Group 1171275700">
          <circle cx="4.91935" cy="4.91935" fill="var(--fill-0, #4ADE80)" id="Ellipse 1626" r="4.25269" stroke="var(--stroke-0, #020506)" strokeWidth="1.33333" />
          <g clipPath="url(#clip0_19_2975)" id="Frame">
            <g id="Vector"></g>
          </g>
        </g>
        <defs>
          <clipPath id="clip0_19_2975">
            <rect fill="white" height="7.87097" transform="translate(0.983416 0.983869)" width="7.87097" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Group47() {
  return (
    <div className="absolute contents inset-[89.06%_81.16%_4.4%_4.65%]">
      <div className="absolute inset-[89.06%_81.16%_4.4%_4.65%]">
        <img alt="" className="block max-w-none size-full" height="61" src={imgEllipse10} width="61" />
      </div>
      <Group23 />
    </div>
  );
}

function Frame22() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[5px] items-start leading-[normal] left-[calc(50%+5.5px)] top-[calc(50%+395.5px)] translate-x-[-50%] translate-y-[-50%] whitespace-pre">
      <p className="font-['Onest:Bold',sans-serif] font-bold relative shrink-0 text-[16px] text-white">Darrell Steward</p>
      <p className="font-['Onest:Regular',sans-serif] font-normal relative shrink-0 text-[#c391f3] text-[14px]">{`Hey There what's up? is everything a...`}</p>
    </div>
  );
}

function Group24() {
  return (
    <div className="absolute contents inset-0">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19 19">
        <circle cx="9.5" cy="9.5" fill="var(--fill-0, #C391F3)" id="Ellipse 1627" r="9.5" />
      </svg>
      <p className="absolute capitalize font-['Onest:Bold',sans-serif] font-bold inset-[15.79%_31.58%_15.79%_36.84%] leading-[normal] text-[10px] text-center text-white whitespace-pre">2</p>
    </div>
  );
}

function Frame10() {
  return (
    <div className="absolute left-1/2 overflow-clip size-[19px] top-1/2 translate-x-[-50%] translate-y-[-50%]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Vector"></g>
      </svg>
      <div className="absolute inset-[29.17%_8.33%_29.17%_29.17%]" data-name="Vector">
        <div className="absolute inset-[-10%_-6.67%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.4583 9.5">
            <path d={svgPaths.p36472c00} id="Vector" stroke="var(--stroke-0, #52525B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.58333" />
          </svg>
        </div>
      </div>
      <div className="absolute inset-[29.17%_29.17%_29.17%_8.33%]" data-name="Vector">
        <div className="absolute inset-[-10%_-6.67%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.4583 9.5">
            <path d={svgPaths.p5847500} id="Vector" stroke="var(--stroke-0, #52525B)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.58333" />
          </svg>
        </div>
      </div>
      <Group24 />
    </div>
  );
}

function Frame11() {
  return (
    <div className="absolute inset-[92.49%_4.65%_5.47%_90.93%] overflow-clip" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Vector"></g>
      </svg>
      <Frame10 />
    </div>
  );
}

function Group48() {
  return (
    <div className="absolute contents left-[93.5px] top-[839px]">
      <Frame22 />
      <p className="absolute font-['Onest:Regular',sans-serif] font-normal inset-[90.02%_4.65%_8.37%_87.44%] leading-[normal] text-[12px] text-right text-white whitespace-pre">04:43</p>
      <Frame11 />
    </div>
  );
}

function Group35() {
  return (
    <div className="absolute contents left-[20px] top-[830px]">
      <Group47 />
      <Group48 />
    </div>
  );
}

function Group() {
  return (
    <div className="absolute inset-[23.63%_41.21%_11.91%_0]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.1094 15.4688">
        <g id="Group">
          <path d={svgPaths.p2450a800} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents inset-[23.63%_41.21%_11.91%_0]" data-name="Group">
      <Group />
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute inset-[11.91%_0_23.63%_52.93%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.2969 15.4688">
        <g id="Group">
          <path d={svgPaths.p77e8e80} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute contents inset-[11.91%_0_23.63%_52.93%]" data-name="Group">
      <Group2 />
    </div>
  );
}

function Fi() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="fi_1017513">
      <Group1 />
      <Group3 />
    </div>
  );
}

function Frame26() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-center min-h-px min-w-px opacity-60 relative">
      <Fi />
      <p className="font-['Onest:SemiBold',sans-serif] font-semibold leading-[normal] relative shrink-0 text-[12px] text-white whitespace-pre">Matchs</p>
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute inset-[10%_9.98%_10%_10.07%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.1881 19.2">
        <g id="Group">
          <path d={svgPaths.p112f7180} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p6456c00} fill="var(--fill-0, white)" id="Vector_2" />
          <path d={svgPaths.p3c0e9080} fill="var(--fill-0, white)" id="Vector_3" />
          <path d={svgPaths.p11f58ac0} fill="var(--fill-0, white)" id="Vector_4" />
          <path d={svgPaths.p1def0b00} fill="var(--fill-0, white)" id="Vector_5" />
        </g>
      </svg>
    </div>
  );
}

function Fi1() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="fi_8033159">
      <Group4 />
    </div>
  );
}

function Frame24() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] h-[45px] items-center min-h-px min-w-px opacity-60 relative">
      <Fi1 />
      <p className="font-['Onest:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[12px] text-white whitespace-pre">Trophies</p>
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute inset-[8.33%_8.42%_8.2%_8.33%]" data-name="Group">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9802 20.0325">
        <g id="Group">
          <path d={svgPaths.p334c8f00} fill="var(--fill-0, #C391F3)" id="Vector" />
          <path d={svgPaths.p21711400} fill="var(--fill-0, #C391F3)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Fi2() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="fi_9383383">
      <Group5 />
    </div>
  );
}

function Frame23() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] h-[45px] items-center min-h-px min-w-px relative">
      <Fi2 />
      <p className="font-['Onest:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[#c391f3] text-[12px] whitespace-pre">Chats</p>
    </div>
  );
}

function UserRoundedSvgrepoCom() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="user-rounded-svgrepo-com 1">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="user-rounded-svgrepo-com 1">
          <path d={svgPaths.p1e1f000} fill="var(--fill-0, white)" id="Vector" />
          <path d={svgPaths.p36dd7ec0} fill="var(--fill-0, white)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Frame25() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-center min-h-px min-w-px opacity-60 relative">
      <UserRoundedSvgrepoCom />
      <p className="font-['Onest:Regular',sans-serif] font-normal leading-[normal] relative shrink-0 text-[12px] text-white whitespace-pre">Profile</p>
    </div>
  );
}

function Frame27() {
  return (
    <div className="absolute bottom-[20px] content-stretch flex gap-[56px] items-start left-1/2 translate-x-[-50%] w-[348px]">
      <Frame26 />
      <Frame24 />
      <Frame23 />
      <Frame25 />
    </div>
  );
}

function Group50() {
  return (
    <div className="absolute bottom-0 contents left-1/2 translate-x-[-50%]">
      <div className="absolute backdrop-blur-[102.315px] bg-[rgba(255,255,255,0.02)] bottom-0 h-[85px] left-0 rounded-tl-[20px] rounded-tr-[20px] w-[430px]" />
      <Frame27 />
    </div>
  );
}

function Layer() {
  return (
    <div className="absolute inset-[9.37%_13.55%_9.38%_13.55%]" data-name="Layer 2">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.1211 14.625">
        <g id="Layer 2">
          <path d={svgPaths.p63f6680} fill="var(--fill-0, #3B82F6)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Fi3() {
  return (
    <div className="overflow-clip relative shrink-0 size-[18px]" data-name="fi_15603556">
      <Layer />
    </div>
  );
}

function Frame29() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0">
      <Fi3 />
      <p className="font-['Onest:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#3b82f6] text-[14px] whitespace-pre">Profile</p>
    </div>
  );
}

function Frame33() {
  return (
    <div className="bg-[rgba(255,255,255,0.04)] h-[82px] relative shrink-0 w-[71px]">
      <div className="content-stretch flex items-center justify-center overflow-clip px-[24px] py-[14px] relative rounded-[inherit] size-full">
        <Frame29 />
      </div>
      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.05)] border-l border-r border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame12() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_19_2950)" id="Frame">
          <g id="Vector"></g>
          <path d={svgPaths.p238dce80} id="Vector_2" stroke="var(--stroke-0, #F97316)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M13.773 4.227L4.227 13.773" id="Vector_3" stroke="var(--stroke-0, #F97316)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_19_2950">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame32() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0">
      <Frame12 />
      <p className="font-['Onest:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#f97316] text-[14px] whitespace-pre">Block</p>
    </div>
  );
}

function Frame36() {
  return (
    <div className="bg-[rgba(255,255,255,0.04)] h-[82px] relative shrink-0 w-[71px]">
      <div className="content-stretch flex items-center justify-center overflow-clip px-[24px] py-[14px] relative rounded-[inherit] size-full">
        <Frame32 />
      </div>
      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.05)] border-r border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame13() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_19_2960)" id="Frame">
          <g id="Vector"></g>
          <path d={svgPaths.p219b88dc} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d={svgPaths.p3a4bb280} id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d={svgPaths.p18eb7ed8} id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M2.25 2.25L15.75 15.75" id="Vector_5" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_19_2960">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame30() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-center justify-center opacity-80 relative shrink-0">
      <Frame13 />
      <p className="font-['Onest:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[14px] text-white whitespace-pre">Mute</p>
    </div>
  );
}

function Frame34() {
  return (
    <div className="bg-[rgba(255,255,255,0.04)] h-[82px] relative shrink-0 w-[71px]">
      <div className="content-stretch flex items-center justify-center overflow-clip px-[16px] py-[14px] relative rounded-[inherit] size-full">
        <Frame30 />
      </div>
      <div aria-hidden="true" className="absolute border-0 border-[rgba(255,255,255,0.05)] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame14() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Frame">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g clipPath="url(#clip0_19_2999)" id="Frame">
          <g id="Vector"></g>
          <path d="M3 5.25H15" id="Vector_2" stroke="var(--stroke-0, #EF4444)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M7.5 8.25V12.75" id="Vector_3" stroke="var(--stroke-0, #EF4444)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M10.5 8.25V12.75" id="Vector_4" stroke="var(--stroke-0, #EF4444)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d={svgPaths.p3e85cc0} id="Vector_5" stroke="var(--stroke-0, #EF4444)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d={svgPaths.p2bb7bd96} id="Vector_6" stroke="var(--stroke-0, #EF4444)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
        <defs>
          <clipPath id="clip0_19_2999">
            <rect fill="white" height="18" width="18" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Frame31() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-center justify-center relative shrink-0">
      <Frame14 />
      <p className="font-['Onest:Medium',sans-serif] font-medium leading-[normal] relative shrink-0 text-[#ef4444] text-[14px] whitespace-pre">Delete</p>
    </div>
  );
}

function Frame35() {
  return (
    <div className="bg-[rgba(255,255,255,0.04)] h-[82px] relative shrink-0 w-[71px]">
      <div className="content-stretch flex flex-col items-center justify-center overflow-clip px-[16px] py-[14px] relative rounded-[inherit] size-full">
        <Frame31 />
      </div>
      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.05)] border-l border-r border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Frame28() {
  return (
    <div className="absolute content-stretch flex items-start right-0 top-[261px]">
      <Frame33 />
      <Frame36 />
      <Frame34 />
      <Frame35 />
    </div>
  );
}

function Group6() {
  return (
    <div className="absolute h-[20.537px] left-[370px] top-[79px] w-[17.213px]">
      <div className="absolute inset-[0_0_-4.15%_-4.95%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18.064 21.3883">
          <g id="Group 8">
            <g id="Mask Group 17203">
              <path d={svgPaths.p34186100} id="notification (4)" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.70314" />
            </g>
            <circle cx="13.064" cy="5" fill="var(--fill-0, #FF7676)" id="Ellipse 313" r="4.36132" stroke="var(--stroke-0, #141414)" strokeWidth="1.27736" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Group7() {
  return (
    <div className="absolute contents left-[353px] top-[64px]">
      <div className="absolute bg-[rgba(255,255,255,0.08)] left-[353px] rounded-[25.25px] size-[50.5px] top-[64px]" />
      <Group6 />
    </div>
  );
}

function VuesaxLinearSearchNormal() {
  return (
    <div className="absolute contents inset-0" data-name="vuesax/linear/search-normal">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 22">
        <g id="search-normal">
          <path d={svgPaths.p29c64470} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M19.25 20.625L16.5 17.4167" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <g id="Vector_3" opacity="0"></g>
        </g>
      </svg>
    </div>
  );
}

function VuesaxLinearSearchNormal1() {
  return (
    <div className="absolute left-[315px] opacity-60 size-[22px] top-[78px]" data-name="vuesax/linear/search-normal">
      <VuesaxLinearSearchNormal />
    </div>
  );
}

function Group49() {
  return (
    <div className="absolute contents left-[315px] top-[78px]">
      <VuesaxLinearSearchNormal1 />
    </div>
  );
}

export default function IPhone1415ProMax() {
  return (
    <div className="bg-black relative size-full" data-name="iPhone 14 & 15 Pro Max - 560">
      <div className="absolute flex h-[195.363px] items-center justify-center left-[171px] top-[623px] w-[626.238px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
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
      <div className="absolute h-[76.766px] left-1/2 top-[885.94px] translate-x-[-50%] w-[528.833px]">
        <div className="absolute inset-[-109.42%_-15.88%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 696.833 244.766">
            <g filter="url(#filter0_f_19_3026)" id="Ellipse 15" opacity="0.2">
              <ellipse cx="348.417" cy="122.383" fill="url(#paint0_linear_19_3026)" rx="264.417" ry="38.3831" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="244.766" id="filter0_f_19_3026" width="696.833" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                <feGaussianBlur result="effect1_foregroundBlur_19_3026" stdDeviation="42" />
              </filter>
              <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_19_3026" x1="84" x2="612.833" y1="122.383" y2="122.383">
                <stop stopColor="#C391F3" />
                <stop offset="1" stopColor="#277FA7" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <div className="absolute flex h-[628.204px] items-center justify-center left-[-168px] top-[185px] w-[392.164px]" style={{ "--transform-inner-width": "0", "--transform-inner-height": "0" } as React.CSSProperties}>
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
      <Group8 />
      <p className="absolute font-['Onest:Bold',sans-serif] font-bold leading-[normal] left-[calc(50%-195px)] text-[20px] text-white top-[76px] whitespace-pre">Chats</p>
      <Group27 />
      <div className="absolute h-0 left-[19px] top-[262px] w-[391px]">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 391 1">
            <line id="Line 352" opacity="0.06" stroke="var(--stroke-0, white)" x2="391" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <Group30 />
      <div className="absolute h-0 left-[19px] top-[343px] w-[391px]">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 391 1">
            <line id="Line 352" opacity="0.06" stroke="var(--stroke-0, white)" x2="391" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <Group31 />
      <div className="absolute h-px left-[19px] top-[436px] w-[391px]">
        <div className="absolute bottom-full left-0 right-0 top-[-100%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 391 1">
            <line id="Line 355" opacity="0.06" stroke="var(--stroke-0, white)" x2="391" y1="0.5" y2="1.5" />
          </svg>
        </div>
      </div>
      <Group36 />
      <div className="absolute h-px left-[19px] top-[530px] w-[391px]">
        <div className="absolute bottom-full left-0 right-0 top-[-100%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 391 1">
            <line id="Line 355" opacity="0.06" stroke="var(--stroke-0, white)" x2="391" y1="0.5" y2="1.5" />
          </svg>
        </div>
      </div>
      <Group33 />
      <div className="absolute h-px left-[19px] top-[624px] w-[391px]">
        <div className="absolute bottom-full left-0 right-0 top-[-100%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 391 1">
            <line id="Line 355" opacity="0.06" stroke="var(--stroke-0, white)" x2="391" y1="0.5" y2="1.5" />
          </svg>
        </div>
      </div>
      <Group37 />
      <div className="absolute h-px left-[19px] top-[718px] w-[391px]">
        <div className="absolute bottom-full left-0 right-0 top-[-100%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 391 1">
            <line id="Line 355" opacity="0.06" stroke="var(--stroke-0, white)" x2="391" y1="0.5" y2="1.5" />
          </svg>
        </div>
      </div>
      <Group34 />
      <div className="absolute h-px left-[19px] top-[813px] w-[391px]">
        <div className="absolute bottom-full left-0 right-0 top-[-100%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 391 1">
            <line id="Line 355" opacity="0.06" stroke="var(--stroke-0, white)" x2="391" y1="0.5" y2="1.5" />
          </svg>
        </div>
      </div>
      <Group35 />
      <p className="absolute font-['SF_Pro_Display:Semibold',sans-serif] leading-[normal] left-[20px] not-italic text-[#d4d4d8] text-[14px] top-[152px] tracking-[-0.28px] tracking-[-0.32px] whitespace-pre">
        <span className="font-['Onest:SemiBold',sans-serif] font-semibold">{`All Conversations `}</span>
        <span className="font-['Onest:Regular',sans-serif] font-normal">(34)</span>
      </p>
      <div className="absolute bg-gradient-to-b bottom-[-23px] from-[rgba(0,0,0,0)] h-[202px] left-1/2 rounded-tl-[22px] rounded-tr-[22px] to-[96.535%] to-[rgba(0,0,0,0.7)] translate-x-[-50%] w-[420px]" data-name="renaissance-portrait-woman-as-sun-goddess" />
      <Group50 />
      <div className="absolute h-0 left-0 top-[131px] w-[430px]">
        <div className="absolute inset-[-1px_0_0_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 430 1">
            <line id="Line 3" stroke="var(--stroke-0, white)" strokeOpacity="0.2" x2="430" y1="0.5" y2="0.5" />
          </svg>
        </div>
      </div>
      <Frame28 />
      <Group7 />
      <Group49 />
    </div>
  );
}