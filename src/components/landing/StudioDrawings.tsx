/* These small inline illustrations share the type, ink and accent colours of the page. */
const ink = "var(--ink)";
const accent = "var(--illustration-red)";
const light = "var(--illustration-pink)";
const silver = "var(--illustration-grey)";
const paper = "var(--paper)";

export function Spark({ x, y, radius, color, angle = 0 }: {
  x: number; y: number; radius: number; color: string; angle?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${radius / 36})`} stroke={color} strokeWidth="4.6" strokeLinecap="butt">
      <g data-art-motion="spark">
        {[0, 60, 120, 180, 240, 300].map(a => <path key={a} transform={`rotate(${a})`} d="M19 0H36" />)}
      </g>
    </g>
  );
}

export function PuzzleDrawing() {
  return (
    <svg viewBox="0 0 350 186" fill="none" stroke={ink} strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round"
      role="presentation" aria-hidden="true" focusable="false">
      <Spark x={36} y={66} radius={35} angle={-4} color={accent} />
      <Spark x={330} y={124} radius={16} color={ink} />
      {/* Shoulders, collar and face */}
      <path d="M168 186v-58q0-24 30-28l27-8 23 3q28 4 34 31l6 60" fill={paper} />
      <path d="M221 84v34l28-22-9-21m-47 34 15 13 13-7" />
      <path d="M187 32q-5-7 0-17 7-14 27-6 10-5 19 6 14 2 17 20 2 10-6 22l-14 8-38-25Z" fill={ink} />
      <path d="M225 19q8-10 15-3m-8 1q-3-5-1-8" />
      <path d="M197 15q-14 12-15 38-3 19 9 25 6 4 17 4l12 12q18-6 24-23 13-1 13-12 0-8-7-10-9-2-12 9l-5-2q3-10-3-16-9-1-11-11-6 1-10-5-11 0-12-9Z" fill={paper} />
      <path d="M242 61q2-6 8-4m-60 9q6 3 10-2m-5-27q5-2 10 2m-28 0q3-3 8-2" />
      <path stroke={light} d="M191 49q3-3 6 0m21 2 19 3" />
      <ellipse stroke={light} cx="183" cy="50" rx="9" ry="11" />
      <circle stroke={light} cx="207" cy="52" r="11"/>
      <path d="m190 48-3 13 5 1" />
      <path strokeWidth="3.1" d="M186 49v2m17-1v3" />
      {/* Four interlocking pieces */}
      <path d="M106 186v-48h16q5 0 2 5c-10 13 9 25 18 13 3-4 3-8-1-13q-2-5 3-5h20v48Z" fill={light} stroke="none"/>
      <path d="M106 139V93q0-12 13-12h45v19q0 5-6 2c-12-12-30 6-16 17 5 4 11 3 16-1q6-3 6 2v19h-21q-4 0 0 6c8 15-11 24-19 13q-5-7 1-14 4-5-2-5Z" fill={ink} stroke="none" />
      <path d="M164 81h46q12 0 12 12v46h-18q-6 0-2-6c8-13-5-27-17-20-8 4-9 12-5 20q4 6-2 6h-14v-19q0-6-6-2c-14 11-27-7-16-17q8-7 16 1 6 4 6-2Z" fill={paper} />
      <path d="M164 186v-47h15q5 0 1-5c-9-16 6-29 18-21q11 7 4 21-4 5 1 5h19v47Z" fill={ink} />
      {/* Fingers curling over opposite edges of the puzzle */}
      <path d="M106 138q-13-4-10-13-5-5-2-11-3-5 0-10-3-8 5-11l19-5q7-1 7 5 0 3-5 5 3 6-2 10 4 6-2 11 4 5-1 8l-9 4Z" fill={paper}/>
      <path d="m94 104 26-6m-26 16 24-6m-22 17 20-6" />
      <path d="M247 186q12-43-10-51-13-4-23 1-5 3 2 8-6 4-1 10-7 6 0 10-3 6 3 10l17 9" fill={paper} />
      <path d="m216 144 15 4m-16 6 18 5m-18 5 18 5" />
    </svg>
  );
}

export function Gear({ x, y, radius, color }: { x: number; y: number; radius: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${radius / 48})`} fill={color} stroke="none">
      <g data-art-motion="spark">
        {[0,45,90,135,180,225,270,315].map(angle =>
          <rect key={angle} x="-9" y="-48" width="18" height="14" rx="1" transform={`rotate(${angle})`} />)}
        <circle r="38" />
        <circle r="24" fill={paper} />
        <circle r="22.5" />
        <circle r="12" fill={paper} />
      </g>
    </g>
  );
}

export function WorkflowDrawing() {
  return (
    <svg viewBox="0 0 500 302" stroke={ink} fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
      role="presentation" aria-hidden="true" focusable="false">
      <Spark x={384} y={30} radius={25} color={accent} angle={-6} />
      <Spark x={95} y={219} radius={28} color={light} angle={-8} />
      <Gear x={27} y={156} radius={21} color={accent} />
      <Gear x={300} y={121} radius={49} color={light} />
      <Gear x={206} y={131} radius={21} color={silver} />
      <Gear x={420} y={166} radius={21} color={accent} />
      <Gear x={457} y={257} radius={43} color={light} />
      {/* Light bulb */}
      <g transform="translate(113 53) rotate(15)">
        <path stroke={silver} d="M-14 42q0-9-9-19a33 33 0 1 1 46 0q-9 10-9 19Z"/>
        <path d="M-4 43q3-48-11-47c-6 1 5 17 16 12C9 4 5-19 1-19c-7 0-5 28 5 27 9-1 18-16 11-16Q5-7 5 43" />
        <path d="M-16 40h32v18q0 6-7 6H-9q-7 0-7-6Z" fill={ink} />
        <path d="M-17 48h34m-34 7h34" />
      </g>
      <path stroke={silver} d="M434 63h25q19 0 19 20v2q0 19-19 19h-4l-18 11 2-11q-21 0-21-19v-2q0-20 16-20Z"/>
      <path d="m435 85 8 8 21-21" />
      {/* Hair, face and glasses */}
      <path fill={ink} d="M248 251q-19 2-25-13-11-3-8-17-2-12 9-16 4-32 40-34 31 0 41 36 11 5 7 17 3 13-11 14-7 11-23 10Z"/>
      <path fill={paper} d="M250 248v-19q-13-5-15-16-11 1-11-8 0-9 11-6 9-4 10-14 13 7 22-4 3 11 21 17 11-3 11 5 2 9-11 11-1 13-11 18v15l12 4q-21 36-51 1Z"/>
      <path d="M251 231q8 6 17 4m-9-19q3 2 7-1m-4-9 1 5" />
      <path d="M250 197v2m22-3v2" strokeWidth="3.2" />
      <g stroke={light} strokeWidth="2.4">
        <circle cx="247" cy="202" r="10.5" /><circle cx="276" cy="201" r="10.5"/>
        <path d="M257 201q4-3 8 0m-29 0-6-1m56 0 6-1"/>
      </g>
      <path fill={ink} d="m189 301 8-54 44 1q21 22 42-1l43-5 23 59Z"/>
      {/* Hands lifting two gears */}
      <path fill={paper} d="m137 301 39-102-16-12q-10-6-5-16l12-18 6-2 1-23q1-10 7-6 3 2 2 12l1 14q15 20 24 16l11-16q4-7 8-4 4 2-1 15l-6 17-11 15-7 9-4 101"/>
      <path d="M173 151q16 4 11 12-1 2-4 2m-18-5q4-6 10-2l9 5q6 6 0 9-2 1-6-2l-10-4m-5 1q5-3 10 0l6 5q4 5 0 8-3 2-10-4m-8-3q4-2 10 3l2 4q3 9-7 4" />
      <path fill={paper} d="m340 301-30-104 15-34-4-13q-10-11-6-15 3-3 9 2l-7-10q-4-7 1-9 3-1 8 4-1-10 7-6l6 5q3-8 9-3l15 18-9 29 47 136"/>
      <path d="m324 137 8 15m-6-30 11 14 4 13m-2-28 9 12 1 11m-25-6 6 4" />
    </svg>
  );
}
