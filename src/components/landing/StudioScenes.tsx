import type { ReactNode } from "react";
import { Gear, PuzzleDrawing, Spark } from "./StudioDrawings";

const ink = "var(--ink)";
const white = "var(--paper)";
const red = "var(--illustration-red)";
const pink = "var(--illustration-pink)";
const blue = "var(--illustration-grey)";

function Scene({ box, children }: { box: string; children: ReactNode }) {
  return (
    <svg viewBox={box} fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

function Heart({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${size})`} stroke="none">
    <path d="M0 25C-7 19-30 6-30-10C-30-28-9-33 0-19C9-33 30-28 30-10C30 6 7 19 0 25Z" fill={red} data-art-motion="heart" />
  </g>;
}

function CodeWindow() {
  return (
    <g>
      <rect x="1" y="1" width="242" height="166" rx="14" fill={white} />
      <path d="M1 30V15Q1 1 15 1h214q14 0 14 14v15Z" fill={ink} />
      {[17,29,41].map(x => <circle key={x} cx={x} cy="15" r="3" stroke="none" fill={x===17 ? pink : white}/>)}
      <rect x="19" y="48" width="103" height="99" rx="5" stroke="none" fill="var(--wash)" />
      <circle cx="87" cy="73" r="13" fill={pink} stroke="none" />
      <path d="m19 124 31-37 47 60H24q-5 0-5-5Z" fill={ink} stroke="none" />
      <path d="m60 147 36-45 26 26v14q0 5-5 5Z" fill={pink} stroke="none" />
      <path strokeWidth="5" d="M144 62h61"/>
      <path d="M144 82h79m-79 13h63m-63 13h48" />
      <rect x="143" y="124" width="52" height="18" rx="5" fill={red} stroke="none" />
    </g>
  );
}

/* The two people are drawn separately so we can compose different scenes. */
function Designer() {
  return (
    <g>
      <path fill={ink} d="M-61 24Q-83 15-67-11Q-75-43-48-50Q-28-78-7-68Q20-81 41-53Q73-48 65-19Q83-1 67 22Q77 55 42 57L-42 58Q-72 56-61 24Z" />
      <path d="M-23 42v17q-33 5-48 25l-19 70H92l-17-66Q70 64 18 59V33Z" fill={ink}/>
      <path d="M-29 31v27l-10 3Q-10 92 28 61l-11-3V24Z" fill={white}/>
      <path d="M-45-24Q-48 13-38 28Q-23 48-5 44Q24 40 33 14Q52 16 50-1Q48-13 34-7L33-18Q15-18 4-36Q-12-24-26-35Q-34-22-45-24Z" fill={white}/>
      <path d="M37 1q2-4 7-3M-16 21q7 6 14 0m-16-26-4 16h6M-36-14q5-4 10-1m24-1q6-3 11 2"/>
      <path strokeWidth="4" d="M-32 0v3M0-1v3"/>
      <g stroke={pink} strokeWidth="3"><circle cx="-35" cy="3" r="13"/><circle cx="3" cy="3" r="14"/><path d="M-22 2q6-5 11 0m28-1 17-5"/></g>
      <path stroke={white} d="m-54 92-8 43m112-41 8 40" />
    </g>
  );
}

function Developer() {
  return (
    <g>
      <path d="M-20 36v20Q-73 63-75 107l-5 93H79L65 99Q61 63 18 55V33Z" fill={pink} />
      <path d="M-21 32v24l24 23 16-23-1-26Z" fill={white} />
      <path d="m-21 55-17 8 17 26L3 79l15 11 11-30-10-5L3 79Z" fill={white} />
      <path d="M-44 3q-25-38 1-56 2-23 29-19 19-15 32 1 25-2 28 22 15 9 10 23Q53-7 36-9L-4 12Z" fill={ink}/>
      <path d="M-26-19Q-1-26 5-45q11 17 35 14l5 37Q48 42 17 45Q-12 47-27 18Q-49 14-45 0q1-12 16-9Z" fill={white}/>
      <path d="M-28-50q-10-23-31-16m21 9q-7-20 2-24M-38 1q4-2 8 3M5-15q5-4 11-2m16-2q5-4 10-1M22-1l6 13-6 2m-9 10q8 6 15-1"/>
      <path d="M10 0v4m26-7v4" strokeWidth="4" />
      <path d="M-27 0 1 5" />
      <g stroke={ink} strokeWidth="2.6"><circle cx="9" cy="3" r="12"/><ellipse cx="39" cy="-1" rx="10" ry="12"/><path d="M21 2q5-4 8-2"/></g>
      <path d="M-49 101l-3 60 33-7m-28 7-15 2m59-76 6 69" />
      <path d="M0 104v1m2 20v1" strokeWidth="4"/>
    </g>
  );
}

function Laptop() {
  return <g>
    <path fill={white} d="M0 0h156q10 0 11 10l17 91H16L-7 9Q-9 0 0 0Z" />
    <path fill={ink} d="M15 101h202q0 9-12 9H23q-8 0-8-9Z"/>
    <path transform="translate(68 43) skewX(12)" d="M0 0h36l-6 7H6Zm8 11h18l-7 9-3 4Z" fill={ink} stroke="none"/>
    <path d="m92 65 8-11h7L94 71Z" fill={red} stroke="none"/>
  </g>;
}

function Post() {
  return <g>
    <rect width="99" height="164" rx="15" fill={ink} />
    <rect x="6" y="6" width="87" height="147" rx="10" fill={white} />
    <path d="M39 11h22" strokeWidth="4"/>
    <circle cx="21" cy="30" r="7" stroke="none" fill={pink} />
    <path d="M35 30h30m-50 97h64m-64 10h44" />
    <rect x="13" y="44" width="73" height="65" rx="4" fill={pink} stroke="none" />
    <path d="m42 62 22 14-22 14Z" fill={white} stroke="none"/>
    <Heart x={21} y={116} size={.17}/>
  </g>;
}

export function StudioTeam({ about = false }: { about?: boolean }) {
  return (
    <Scene box="0 0 550 364">
      <Spark x={44} y={66} radius={26} angle={10} color={red} />
      <Spark x={501} y={222} radius={20} angle={10} color={pink} />
      <g transform="translate(178 38)"><CodeWindow /></g>
      <g transform="translate(130 149)"><Developer /></g>
      <g transform="translate(391 193)"><Designer /></g>
      {about ? (
        <g transform="translate(182 188) rotate(9)">
          <path d="M0 0h91v121H0Z" fill={white} />
          <path d="M14 24h48m-48 18h63M14 60h43" />
          <path d="m30 88 11 9 23-26" stroke={red} strokeWidth="5" />
        </g>
      ) : <g transform="translate(196 165) rotate(10)"><Post /></g>}
      <path fill={white} d="m108 293 44-7 26-21q9-8 15-4l-3 8 20-8q9-2 10 4 1 4-5 7 8 4 1 11 6 5-2 10 3 12-29 22l-69 19Z"/>
      <path d="m190 269-10 6m14 4 21-7m-19 16 20-5m-17 15 15-5"/>
      <path fill={pink} d="m80 251-7 48 52-9 13 51-51 8H59q-14-2-10-36l5-55" />
      <g transform="translate(279 240)"><Laptop /></g>
      <path d="M12 350h526" />
      <g transform="translate(446 53) rotate(10)">
        <path d="M14 0h47q14 0 14 14v27q0 13-13 13H38L20 70V54h-7Q0 54 0 40V15Q0 0 14 0Z" fill={white}/>
        <Heart x={37} y={27} size={.53} />
      </g>
      <g transform="translate(13 163) rotate(-8)" stroke={blue}>
        <path d="M6 0h45q7 0 7 7v25q0 7-7 7h-5v12L33 39H6q-6 0-6-6V6q0-6 6-6Z" fill={white} />
        <path d="m19 20 7 7 13-14" stroke={ink} />
      </g>
      <path d="M291 148l5 20 4-6 6 6 4-4-6-6 8-3Z" fill={red} stroke={red}/>
      <path d="m139 31 11-17m-24 18-3-18m27 28 16-5" stroke={blue} strokeWidth="3" />
    </Scene>
  );
}

function Pen() {
  return <g>
    <path d="M0 0q0-6 6-6h10q6 0 6 6v112l-11 24L0 112Z" fill={pink} />
    <path d="M0 111h22l-11 25Z" fill={white}/>
    <path d="m7 127 4 9 4-9Z" fill={ink} />
    <path d="M0 9h22m-11 5v90" />
  </g>;
}

function PricingScene() {
  return <>
    <g transform="translate(102 28) rotate(-8 69 84)">
      <path d="M0 0h138v165H0Z" fill={white}/>
      <path d="M18 42h74M18 63h95m-95 21h48m-48 21h77" />
      <path d="M18 21h37" stroke={red} strokeWidth="6"/>
      <path d="m23 136 9 9 19-21" strokeWidth="4"/>
    </g>
    <g transform="translate(187 78) rotate(7)">
      <rect width="94" height="116" rx="10" fill={ink} />
      <rect x="11" y="11" width="72" height="26" rx="3" fill={white} stroke="none"/>
      <path d="M56 24h18" stroke={red} strokeWidth="3"/>
      {Array.from({length:12},(_,i)=><rect key={i} x={11+(i%4)*19} y={47+Math.floor(i/4)*21} width="14" height="15" rx="3" fill={i%4===3?pink:white} stroke="none"/>)}
    </g>
    <g transform="translate(58 65) rotate(-21) scale(.86)"><Pen/></g>
  </>;
}

function WorkScene() {
  return <>
    <g transform="translate(70 37) scale(.88)"><CodeWindow /></g>
    <g transform="translate(232 65) rotate(8) scale(.82)"><Post /></g>
    <path d="M165 130l10 46 10-16 16 16 7-8-15-16 16-7Z" fill={red} stroke={white} strokeWidth="3" />
  </>;
}

function JournalScene() {
  return <>
    <path d="M57 67q71-14 123 16 61-28 118-8l-17 99q-57-10-103 18-35-27-112-22Z" fill={ink} />
    <path fill={white} d="M180 77q-56-34-113-26l9 109q55-6 102 27 47-33 96-20l13-113q-60-8-107 23Z" />
    <path d="m180 77-2 110m-89-85q31-3 67 16m-65 2q31-2 66 16m-63 3q33-2 50 10m53-50q32-20 71-17m-73 35q33-16 66-15m-69 34q33-15 63-15"/>
    <path d="M89 71q34 0 64 15v16q-29-15-64-17Z" fill={pink} stroke="none"/>
    <g transform="translate(281 14) rotate(32) scale(.95)"><Pen/></g>
  </>;
}

function MessageScene({ faq }: { faq: boolean }) {
  return <>
    <g transform="translate(180 110) scale(.87)"><Designer /></g>
    <path d="M118 106a62 61 0 0 1 124 0m-1 14q0 30-28 31" strokeWidth="3"/>
    <rect x="109" y="94" width="18" height="34" rx="8" fill={pink} />
    <rect x="234" y="94" width="18" height="34" rx="8" fill={pink} />
    <path d="M207 151h7" strokeWidth="6" />
    <g transform="translate(17 60) rotate(-7)">
      <path d="M13 0h55q13 0 13 13v31q0 13-13 13h-6v15L43 57H13Q0 57 0 44V13Q0 0 13 0Z" fill={white} />
      {faq ? <path d="M30 21c-1-14 21-15 21-1 0 10-11 7-11 16m0 8v.2" stroke={red} strokeWidth="4" /> : <path d="M22 28h.2M40 28h.2M58 28h.2" stroke={red} strokeWidth="7" />}
    </g>
    <g transform="translate(255 19) rotate(10)">
      <rect width="66" height="46" rx="6" fill={pink}/>
      <path d="m1 4 32 24L65 4M2 44l22-22m39 22L42 22"/>
    </g>
  </>;
}

function VideoScene() {
  return <g transform="translate(102 58) rotate(4 80 70)">
    <path d="M0 20h165v100q0 8-8 8H8q-8 0-8-8Z" fill={white} />
    {[0,-17].map(a=><g key={a} transform={`rotate(${a} 0 20)`}>
      <path d="M0 0h165v21H0Z" fill={ink}/>
      {[16,49,82,115,148].map(x=><path key={x} d={`M${x} 3l-9 15`} stroke={white} strokeWidth="6" strokeLinecap="butt" />)}
    </g>)}
    <circle cx="83" cy="75" r="34" fill={pink} stroke="none"/>
    <path d="M75 58l25 17-25 17Z" fill={ink} />
  </g>;
}

export type DrawingSubject = "puzzle" | "work" | "pricing" | "message" | "journal" | "faq" | "video" | "privacy" | "team";

export function BannerDrawing({ subject }: { subject: DrawingSubject }) {
  if (subject === "puzzle") return <PuzzleDrawing />;
  if (subject === "team") return <StudioTeam about />;
  return (
    <Scene box="0 0 350 200">
      <Spark x={31} y={subject === "message" || subject === "faq" ? 155 : 42} angle={-8} radius={21} color={red}/>
      <Spark x={318} y={129} radius={14} color={ink} />
      {subject === "work" && <g transform="translate(10 0) scale(.93)"><WorkScene /></g>}
      {subject === "pricing" && <g transform="translate(14 0) scale(.92)"><PricingScene /></g>}
      {subject === "journal" && <JournalScene />}
      {subject === "video" && <VideoScene />}
      {(subject === "message" || subject === "faq") && <MessageScene faq={subject === "faq"} />}
      {subject === "privacy" && <>
        <path d="M140 95V63a40 40 0 0 1 80 0v32" strokeWidth="12" />
        <rect x="108" y="87" width="144" height="98" rx="12" fill={pink}/>
        <circle cx="180" cy="123" r="13" fill={white}/>
        <path d="M180 137v20" strokeWidth="8"/>
        <Gear x={255} y={72} radius={21} color={blue}/>
      </>}
    </Scene>
  );
}

function DesktopScene({ store, profile }: { store: boolean; profile: boolean }) {
  return <>
    <g transform="translate(94 36) scale(1.34)"><CodeWindow /></g>
    {store ? (
      <g transform="translate(51 149) rotate(-8)">
        <path d="M3 31h120l11 105H-8Z" fill={pink}/>
        <path d="M36 49V23a26 26 0 0 1 52 0v26" strokeWidth="5"/>
        <Heart x={60} y={87} size={.86} />
      </g>
    ) : profile ? (
      <g transform="translate(313 157) scale(.9)"><Designer /></g>
    ) : (
      <g transform="translate(42 152) rotate(-9)">
        <rect width="124" height="103" rx="9" fill={pink} />
        <path d="m43 33-20 18 20 18m37-36 20 18-20 18M70 23 54 80" strokeWidth="4" />
      </g>
    )}
    <g transform="translate(418 99) rotate(34) scale(1.38)"><Pen /></g>
  </>;
}

function SocialScene({ video }: { video: boolean }) {
  return <>
    <g transform="translate(88 64) rotate(-9)">
      <rect width="183" height="188" rx="9" fill={white} />
      <path d="M0 39h183M26 19h58m-55 44h30m13 0h30m13 0h30" />
      <circle cx="65" cy="104" r="20" fill={pink} stroke="none" />
      <path d="m16 158 54-41 27 24 33-35 33 33v24H16Z" fill={ink} />
    </g>
    <g transform="translate(242 22) rotate(10) scale(1.58)"><Post /></g>
    {video ? (
      <g transform="translate(199 72) scale(1.03)"><VideoScene /></g>
    ) : (
      <g transform="translate(336 87)">
        <path d="M0 20Q0 0 20 0h62q22 0 22 21v36q0 17-20 17H48L27 94V74h-8Q0 74 0 56Z" fill={white} />
        <Heart x={53} y={37} size={.8} />
      </g>
    )}
  </>;
}

export function ServiceScene({ slug }: { slug: string }) {
  if (slug === "smart-support") return <BannerDrawing subject="message" />;
  return (
    <Scene box="0 0 480 320">
      <Spark x={36} y={65} radius={24} angle={8} color={red} />
      <Spark x={439} y={245} radius={19} color={ink} />
      {slug === "web-development" ? <>
        <g transform="translate(173 44)"><CodeWindow /></g>
        <g transform="translate(142 111) scale(.94)"><Developer /></g>
        <g transform="translate(165 181) scale(1.08)"><Laptop /></g>
        <Gear x={371} y={51} radius={32} color={pink} />
        <path d="M24 300h396"/>
        <path d="m101 229-5 41 75-6 7 34H89q-28 0-23-23l7-57" fill={pink}/>
      </> : slug === "instagram-management" ? <>
        <g transform="translate(148 145)"><Designer /></g>
        <g transform="translate(257 28) rotate(7) scale(1.51)"><Post /></g>
        <g transform="translate(57 173) rotate(-7) scale(.67)"><JournalScene /></g>
        <path d="M92 271q-7-8-3-13 3-4 9-2-2-9 5-10l11 6q14 6 8 11 8 5 1 11 3 6-4 8l-1 18H90Z" fill={white} />
        <path d="m98 256 15 7m-20 1 18 7m-19 0 15 8" />
        <Heart x={389} y={72} />
        <Heart x={420} y={127} size={.55} />
        <path d="M34 300h396" />
      </> : slug === "posts-and-stories" || slug === "reels-production" ?
        <SocialScene video={slug === "reels-production"} /> :
        <DesktopScene store={slug === "online-store"} profile={slug === "personal-website"} />}
    </Scene>
  );
}
