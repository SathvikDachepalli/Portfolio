import React, { useId } from "react";

/**
 * Flat-vector illustrations: one per interest, plus the Nagatha mascot. Interest art is drawn in
 * the site's own tokens (so it follows the theme), subject kept inside x 60-340 of a 400 box so
 * any tile crop (portrait or square) leaves it whole. Each has one small loop, disabled under
 * prefers-reduced-motion in index.css.
 */

type ArtProps = { className?: string; title: string };

const svgProps = (title: string, className?: string) => ({
  viewBox: "0 0 400 400",
  preserveAspectRatio: "xMidYMid slice" as const,
  role: "img" as const,
  "aria-label": title,
  className,
});

const spinOrigin = (x: number, y: number): React.CSSProperties => ({
  transformOrigin: `${x}px ${y}px`,
  transformBox: "view-box",
});

/** Big soft sun behind each scene, so the subject reads as a poster rather than line art. */
const Halo = ({ cx = 200, cy = 200, r = 150, o = 0.14 }: { cx?: number; cy?: number; r?: number; o?: number }) => (
  <circle cx={cx} cy={cy} r={r} className="f-acc a-pulse" fillOpacity={o} />
);
const Dots = ({ pts }: { pts: [number, number, number?][] }) => (
  <>
    {pts.map(([x, y, d = 0], i) => (
      <circle key={i} cx={x} cy={y} r={2.4} className="f-ink a-twinkle" style={{ animationDelay: `${d}s` }} />
    ))}
  </>
);

export function ControllerArt({ className, title }: ArtProps) {
  return (
    <svg {...svgProps(title, className)}>
      <Halo cy={210} r={150} />
      <Dots
        pts={[
          [84, 98, 0],
          [316, 84, 0.8],
          [338, 190, 1.6],
          [62, 232, 2.2],
        ]}
      />
      {[
        [112, 120, 0],
        [286, 112, 1.3],
        [228, 86, 2.4],
        [160, 96, 3.1],
      ].map(([x, y, d], i) => (
        <rect key={i} x={x} y={y} width={10} height={10} className="f-acc a-float" style={{ animationDelay: `${d}s` }} />
      ))}
      <ellipse cx={200} cy={318} rx={118} ry={13} className="f-bg" fillOpacity={0.5} />
      <g transform="translate(200 220) scale(1.04) translate(-200 -220)">
        <path d="M112 172 C112 148 152 144 170 158 L160 178 Z" className="f-ink" fillOpacity={0.75} />
        <path d="M288 172 C288 148 248 144 230 158 L240 178 Z" className="f-ink" fillOpacity={0.75} />
        <path
          d="M118 168 C92 168 72 198 64 248 C58 284 82 302 104 292 C124 282 134 264 154 258 L246 258 C266 264 276 282 296 292 C318 302 342 284 336 248 C328 198 308 168 282 168 Z"
          className="f-ink"
          fillOpacity={0.94}
        />
        <rect x={176} y={186} width={48} height={22} rx={8} className="f-bg" fillOpacity={0.8} />
        <rect x={186} y={195} width={28} height={4} rx={2} className="f-acc" />
        <circle cx={132} cy={206} r={20} className="f-bg" fillOpacity={0.85} />
        <circle cx={132} cy={206} r={11} className="f-soft" fillOpacity={0.6} />
        <g className="f-bg" fillOpacity={0.85}>
          <rect x={160} y={231} width={10} height={30} rx={3} />
          <rect x={150} y={241} width={30} height={10} rx={3} />
        </g>
        <circle cx={236} cy={246} r={18} className="f-bg" fillOpacity={0.85} />
        <circle cx={236} cy={246} r={10} className="f-soft" fillOpacity={0.6} />
        <circle cx={268} cy={188} r={10.5} className="f-acc a-press" />
        <circle cx={290} cy={206} r={10.5} className="f-bg" fillOpacity={0.75} />
        <circle cx={246} cy={206} r={10.5} className="f-bg" fillOpacity={0.75} />
        <circle cx={268} cy={224} r={10.5} className="f-bg" fillOpacity={0.75} />
      </g>
    </svg>
  );
}

export function BikeArt({ className, title }: ArtProps) {
  const wheel = (cx: number, cy: number) => (
    <g>
      <circle cx={cx} cy={cy} r={48} className="f-bg" fillOpacity={0.55} />
      <circle cx={cx} cy={cy} r={44} fill="none" className="s-ink" strokeWidth={9} strokeOpacity={0.94} />
      <g className="a-spin" style={spinOrigin(cx, cy)}>
        {[0, 45, 90, 135].map((a) => (
          <line key={a} x1={cx} y1={cy - 38} x2={cx} y2={cy + 38} className="s-ink" strokeWidth={2.2} strokeOpacity={0.7} transform={`rotate(${a} ${cx} ${cy})`} />
        ))}
        <circle cx={cx + 26} cy={cy} r={3.5} className="f-acc" />
      </g>
      <circle cx={cx} cy={cy} r={9} className="f-acc" />
    </g>
  );
  return (
    <svg {...svgProps(title, className)}>
      <Halo cx={238} cy={178} r={128} o={0.16} />
      <Dots
        pts={[
          [90, 90, 0],
          [320, 76, 1.1],
          [196, 60, 2],
        ]}
      />
      {/* Speed lines streaming back past the bike */}
      {[
        [52, 140],
        [70, 164],
        [40, 188],
      ].map(([x, y], i) => (
        <line key={i} x1={x} y1={y} x2={x + 52} y2={y} className="s-ink a-road" strokeWidth={4} strokeLinecap="round" strokeOpacity={0.35} strokeDasharray="26 22" style={{ animationDuration: `${0.7 + i * 0.15}s` }} />
      ))}
      <rect x={0} y={314} width={400} height={86} className="f-bg" fillOpacity={0.55} />
      <line x1={0} y1={314} x2={400} y2={314} className="s-ink" strokeWidth={2} strokeOpacity={0.5} />
      <line x1={0} y1={340} x2={400} y2={340} className="s-ink a-road" strokeWidth={3} strokeOpacity={0.45} strokeDasharray="24 24" />
      <g transform="translate(18 20) scale(0.92)">
        <g className="a-bob">
          <path d="M205 236 C170 254 120 250 70 242" fill="none" className="s-soft" strokeWidth={11} strokeLinecap="round" />
          {wheel(120, 266)}
          {wheel(292, 266)}
          <line x1={292} y1={266} x2={264} y2={170} className="s-ink" strokeWidth={7} strokeLinecap="round" />
          <path d="M264 170 L246 150 L226 146" fill="none" className="s-ink" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
          <line x1={120} y1={266} x2={204} y2={248} className="s-ink" strokeWidth={7} strokeLinecap="round" />
          <line x1={150} y1={196} x2={120} y2={266} className="s-ink" strokeWidth={6} strokeLinecap="round" />
          <rect x={172} y={196} width={68} height={54} rx={9} className="f-soft" fillOpacity={0.85} />
          {[202, 212, 222].map((y) => (
            <line key={y} x1={182} y1={y} x2={230} y2={y} className="s-bg" strokeWidth={3} strokeOpacity={0.7} />
          ))}
          <circle cx={206} cy={238} r={8} className="f-bg" />
          <path d="M166 182 C172 150 238 148 256 172 L244 196 L176 198 Z" className="f-acc" />
          <path d="M104 196 C112 180 160 176 170 184 L168 200 L102 202 Z" className="f-ink" />
          <circle cx={278} cy={176} r={13} className="f-bg s-acc" strokeWidth={4} />
          <circle cx={278} cy={176} r={5} className="f-acc a-pulse" />
        </g>
      </g>
    </svg>
  );
}

export function CafeArt({ className, title }: ArtProps) {
  return (
    <svg {...svgProps(title, className)}>
      <Halo cy={200} r={140} />
      <Dots
        pts={[
          [86, 108, 0.4],
          [318, 96, 1.2],
          [330, 214, 2],
          [70, 250, 2.8],
        ]}
      />
      {[
        [170, 0],
        [200, 1.2],
        [230, 2.3],
      ].map(([x, d], i) => (
        <path
          key={i}
          d={`M${x} 172 C${x - 14} 152 ${x + 14} 138 ${x} 118 C${x - 12} 100 ${x + 10} 88 ${x} 70`}
          fill="none"
          className="s-ink a-steam"
          strokeWidth={6}
          strokeLinecap="round"
          strokeOpacity={0.55}
          style={{ animationDelay: `${d}s` }}
        />
      ))}
      <ellipse cx={200} cy={326} rx={128} ry={18} className="f-ink" fillOpacity={0.35} />
      <ellipse cx={200} cy={320} rx={108} ry={14} className="f-ink" fillOpacity={0.8} />
      <path d="M268 222 C322 212 326 282 260 284" fill="none" className="s-ink" strokeWidth={14} strokeLinecap="round" />
      <path d="M126 200 L274 200 L258 296 Q254 322 228 322 L172 322 Q146 322 142 296 Z" className="f-ink" fillOpacity={0.94} />
      <ellipse cx={200} cy={200} rx={74} ry={16} className="f-ink" />
      <ellipse cx={200} cy={203} rx={64} ry={12} className="f-bg" fillOpacity={0.85} />
      <ellipse cx={200} cy={203} rx={64} ry={12} className="f-acc" fillOpacity={0.35} />
      <path d="M200 195 C184 199 180 207 200 213 C220 207 216 199 200 195 Z" className="f-ink" />
      <line x1={200} y1={195} x2={200} y2={214} className="s-bg" strokeWidth={1.6} />
      <path d="M150 252 Q200 262 250 252" fill="none" className="s-acc" strokeWidth={5} strokeLinecap="round" />
      {[
        [84, 330, -20],
        [330, 336, 25],
        [310, 306, 60],
      ].map(([x, y, r], i) => (
        <g key={i} transform={`rotate(${r} ${x} ${y})`}>
          <ellipse cx={x} cy={y} rx={9} ry={6} className="f-acc" />
          <path d={`M${x - 8} ${y} Q${x} ${y - 3} ${x + 8} ${y}`} fill="none" className="s-bg" strokeWidth={1.6} />
        </g>
      ))}
    </svg>
  );
}

export function CharminarArt({ className, title }: ArtProps) {
  const minaret = (x: number) => (
    <g>
      <rect x={x} y={134} width={24} height={196} className="f-ink" fillOpacity={0.92} />
      <rect x={x - 6} y={198} width={36} height={9} className="f-ink" />
      <rect x={x - 6} y={150} width={36} height={9} className="f-ink" />
      <rect x={x + 8} y={170} width={8} height={18} rx={4} className="f-bg" fillOpacity={0.7} />
      <ellipse cx={x + 12} cy={122} rx={15} ry={17} className="f-ink" />
      <path d={`M${x + 12} 106 L${x + 12} 88`} className="s-ink" strokeWidth={3} strokeLinecap="round" />
      <circle cx={x + 12} cy={86} r={4} className="f-acc" />
    </g>
  );
  return (
    <svg {...svgProps(title, className)}>
      <circle cx={298} cy={112} r={30} className="f-acc a-pulse" fillOpacity={0.95} style={{ animationDuration: "5s" }} />
      <Dots
        pts={[
          [92, 70, 0],
          [140, 108, 0.9],
          [200, 56, 1.8],
          [250, 92, 2.6],
          [66, 150, 1.4],
        ]}
      />
      <g className="a-cloud">
        <ellipse cx={186} cy={96} rx={36} ry={10} className="f-ink" fillOpacity={0.3} />
        <ellipse cx={212} cy={88} rx={24} ry={9} className="f-ink" fillOpacity={0.3} />
      </g>
      <g className="a-cloud" style={{ animationDuration: "19s", animationDirection: "alternate-reverse" }}>
        <ellipse cx={168} cy={136} rx={28} ry={7} className="f-ink" fillOpacity={0.2} />
      </g>
      <rect x={126} y={206} width={148} height={124} className="f-ink" fillOpacity={0.94} />
      <rect x={138} y={176} width={124} height={30} className="f-ink" />
      {[150, 175, 200, 225, 250].map((x) => (
        <path key={x} d={`M${x - 10} 176 C${x - 10} 158 ${x + 10} 158 ${x + 10} 176 Z`} className="f-ink" />
      ))}
      {[154, 182, 210, 238].map((x) => (
        <path key={x} d={`M${x - 8} 204 L${x - 8} 190 Q${x} 180 ${x + 8} 190 L${x + 8} 204 Z`} className="f-bg" fillOpacity={0.85} />
      ))}
      <path d="M170 330 L170 262 Q200 224 230 262 L230 330 Z" className="f-bg" fillOpacity={0.9} />
      <path d="M140 330 L140 276 Q151 256 162 276 L162 330 Z" className="f-bg" fillOpacity={0.9} />
      <path d="M238 330 L238 276 Q249 256 260 276 L260 330 Z" className="f-bg" fillOpacity={0.9} />
      {minaret(102)}
      {minaret(274)}
      <rect x={0} y={330} width={400} height={70} className="f-bg" fillOpacity={0.5} />
      <line x1={0} y1={330} x2={400} y2={330} className="s-ink" strokeWidth={2} strokeOpacity={0.5} />
    </svg>
  );
}

/**
 * NAG, the Nagatha mascot, ported from the app's own shapes (MascotShapes.swift, PetPainter) in the
 * painter's 130-unit box: shaggy black hair, red sunglasses pushed up, white star clip, red hoodie,
 * pleated skirt, white sticker keyline. Idle pose with a wave; she blinks and bobs.
 */
const NAG = {
  ink: "#0B0B0B",
  hair: "#17161B",
  red: "#E10600",
  redShade: "#8A0300",
  skin: "#FFE4D6",
  skinShade: "#F0B4A4",
  irisShade: "#4A0300",
  grey: "#666666",
  lens: "#140607",
};
const FACE =
  "M37 50 C37 71 52 84 65 84 C78 84 93 71 93 50 C93 21 37 21 37 50 Z";
const BACK_HAIR =
  "M65 17 C81 16 92 21 98 30 L103 38 L99 46 L103 58 L99 66 L102 80 L97 84 L99 96 L91 88 L87 96 L81 86 L65 80 L53 86 L46 95 L41 88 L33 94 L34 84 L29 80 L32 66 L28 58 L31 46 L27 38 L32 30 C38 21 49 16 65 17 Z";
const BANGS =
  "M34 50 C33 30 46 19 65 19 C84 19 97 30 96 50 L92 47 L90 58 L86 46 L82.5 53 L79 45 L75 56 L71 46 L66 58.5 L62.5 46.5 L58 54 L54 46 L50 57 L46 47 L41.5 56 L37 49 Z";
const TORSO =
  "M52 85 L78 85 Q82 85 83 93 L80 104 L50 104 L47 93 Q48 85 52 85 Z";
const SKIRT =
  "M50 101 L80 101 L87 114 L81 112 L76 115 L70.5 112 L65 115 L59.5 112 L54 115 L49 112 L43 114 Z";
const SKIRT_HEM =
  "M43 114 L49 112 L54 115 L59.5 112 L65 115 L70.5 112 L76 115 L81 112 L87 114";
const HOOD =
  "M52 84 Q45 84 46 90 Q50 95 56 92 L74 92 Q80 95 84 90 Q85 84 78 84 Z";
const LOCK_R =
  "M94 45 L101 60 L97 63 L100 82 L96.5 83 L100 102 Q91 76 90 56 Z";
const LOCK_L = "M36 45 L29 60 L33 63 L30 79 L33.5 80 L31 96 Q39 76 40 56 Z";
const AHOGE = "M58 22 L69 8 L66 17 L78 6 L70 22 Z";
const STAR =
  Array.from({ length: 10 }, (_, k) => {
    const a = -Math.PI / 2 + (k * Math.PI) / 5;
    const r = k % 2 === 0 ? 1 : 0.46;
    return `${k === 0 ? "M" : "L"}${(Math.cos(a) * r).toFixed(3)} ${(Math.sin(a) * r).toFixed(3)}`;
  }).join(" ") + " Z";
const EYE_WHITE = "M-7.5 -5 Q0 -11.5 7.5 -6 C7.5 13 -7.5 13 -7.5 -5 Z";
const LEGS = [58.5, 71.5];

function Eye({ x, side }: { x: number; side: -1 | 1 }) {
  const id = `nag-eye-${side}`;
  return (
    <g transform={`translate(${x} 62) scale(1.08)`}>
      <g className="a-blink">
        <clipPath id={id}>
          <path d={EYE_WHITE} />
        </clipPath>
        <path d={EYE_WHITE} fill="#fff" />
        <g clipPath={`url(#${id})`}>
          <ellipse cx={0} cy={1.5} rx={5} ry={7} fill={NAG.red} />
          <rect
            x={-5}
            y={-5.5}
            width={10}
            height={5.5}
            fill={NAG.irisShade}
            clipPath={`url(#${id})`}
          />
          <ellipse cx={0} cy={-0.5} rx={2.1} ry={3} fill={NAG.ink} />
          <path
            d="M0 -3.2 L2 0 L0 3.2 L-2 0 Z"
            fill="#fff"
            transform="translate(1.9 -1.3) scale(1.5 1.4)"
          />
          <circle cx={-2.3} cy={5} r={1.1} fill="#fff" />
        </g>
        <path
          d={`M${-side * 8} -4.5 Q0 -12.5 ${side * 8.5} -6.5`}
          fill="none"
          stroke={NAG.ink}
          strokeWidth={3.2}
          strokeLinecap="round"
        />
        <path
          d={`M${side * 7.5} -7.5 L${side * 12.5} -10 L${side * 8.5} -3 Z`}
          fill={NAG.ink}
        />
        <path
          d={`M${side * 2.5} 8.3 L${side * 6.5} 5.5`}
          stroke={NAG.ink}
          strokeOpacity={0.7}
          strokeWidth={1.1}
        />
      </g>
    </g>
  );
}

export function NagArt({ className, title }: ArtProps) {
  const uid = useId().replace(/:/g, "");
  const lensPath = (s: number) =>
    `M${s * 13.5 - 5} -8 H${s * 13.5 + 5} Q${s * 13.5 + 11} -8 ${s * 13.5 + 11} -1.5 V1.5 Q${s * 13.5 + 11} 8 ${s * 13.5 + 5} 8 H${s * 13.5 - 5} Q${s * 13.5 - 11} 8 ${s * 13.5 - 11} 1.5 V-1.5 Q${s * 13.5 - 11} -8 ${s * 13.5 - 5} -8 Z`;
  const arm = (sx: number, sy: number, ex: number, ey: number) => {
    const d = `M${sx} ${sy} L${ex} ${ey}`;
    const dx = ex - sx;
    const dy = ey - sy;
    const l = Math.hypot(dx, dy);
    const c = `M${ex - (dx / l) * 5} ${ey - (dy / l) * 5} L${ex - (dx / l) * 2} ${ey - (dy / l) * 2}`;
    return (
      <>
        <path
          d={d}
          stroke="#fff"
          strokeWidth={9.5}
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={d}
          stroke={NAG.ink}
          strokeWidth={8}
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={d}
          stroke={NAG.red}
          strokeWidth={5}
          strokeLinecap="round"
          fill="none"
        />
        <path d={c} stroke={NAG.ink} strokeWidth={6.6} fill="none" />
        <path d={c} stroke={NAG.red} strokeWidth={4.8} fill="none" />
        <circle cx={ex} cy={ey} r={4.4} fill={NAG.ink} />
        <circle cx={ex} cy={ey} r={3.4} fill={NAG.skin} />
      </>
    );
  };
  return (
    <svg
      viewBox="8 0 114 130"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={title}
      className={className}
    >
      <defs>
        <clipPath id={`${uid}-face`}>
          <path d={FACE} />
        </clipPath>
        <clipPath id={`${uid}-bangs`}>
          <path d={BANGS} />
        </clipPath>
        <clipPath id={`${uid}-torso`}>
          <path d={TORSO} />
        </clipPath>
        <clipPath id={`${uid}-skirt`}>
          <path d={SKIRT} />
        </clipPath>
        {LEGS.map((x, i) => (
          <clipPath key={x} id={`${uid}-boot-${i}`}>
            <rect x={x - 5.5} y={116.5} width={11} height={7.5} rx={3} />
          </clipPath>
        ))}
        <clipPath id={`${uid}-hood`}>
          <path d={HOOD} />
        </clipPath>
        <g id={`${uid}-shape-head`}>
          <path d={BACK_HAIR} />
          <path d={BANGS} />
          <path d={LOCK_R} />
          <path d={LOCK_L} />
          <path d={AHOGE} />
        </g>
        <g id={`${uid}-shape-body`}>
          <path d={TORSO} />
          <path d={SKIRT} />
          {LEGS.map((x) => (
            <g key={x}>
              <rect x={x - 3.5} y={108} width={7} height={12} />
              <rect x={x - 5.5} y={116.5} width={11} height={7.5} rx={3} />
            </g>
          ))}
        </g>
      </defs>

      <ellipse cx={65} cy={125} rx={26} ry={3} fill="#000" fillOpacity={0.4} />

      <g className="a-bob-s">
        {/* Sticker keyline, white then ink, behind everything. */}
        {[
          ["#fff", 5.5],
          [NAG.ink, 3],
        ].map(([color, w]) => (
          <g
            key={String(color)}
            fill="none"
            stroke={String(color)}
            strokeWidth={Number(w)}
            strokeLinejoin="round"
          >
            <use href={`#${uid}-shape-head`} />
            <use href={`#${uid}-shape-body`} />
          </g>
        ))}

        <path d={BACK_HAIR} fill={NAG.hair} />
        {/* Legs and boots */}
        {LEGS.map((x, i) => (
          <g key={x}>
            <rect x={x - 3.5} y={108} width={7} height={12} fill={NAG.hair} />
            <rect
              x={x - 5.5}
              y={116.5}
              width={11}
              height={7.5}
              rx={3}
              fill={NAG.ink}
            />
            <rect
              x={x - 5.5}
              y={122.3}
              width={11}
              height={1.7}
              fill={NAG.red}
              clipPath={`url(#${uid}-boot-${i})`}
            />
            {[3.2, 5.6, 8].map((dx) => (
              <line
                key={dx}
                x1={x - 5.5 + dx}
                y1={117.7}
                x2={x - 5.5 + dx}
                y2={120.1}
                stroke={NAG.red}
                strokeWidth={0.9}
                strokeLinecap="round"
              />
            ))}
          </g>
        ))}
        {/* Skirt */}
        <path d={SKIRT} fill={NAG.hair} />
        <g clipPath={`url(#${uid}-skirt)`}>
          <rect x={65} y={100} width={25} height={16} fill={NAG.ink} />
          <path
            d="M58.5 101 L59.5 112 M69.5 101 L70.5 112"
            stroke={NAG.grey}
            strokeWidth={1.2}
            fill="none"
          />
        </g>
        <path
          d={SKIRT}
          fill="none"
          stroke={NAG.ink}
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
        <path
          d={SKIRT_HEM}
          fill="none"
          stroke={NAG.red}
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Hoodie */}
        <path d={TORSO} fill={NAG.red} />
        <g clipPath={`url(#${uid}-torso)`}>
          <rect x={69} y={84} width={20} height={22} fill={NAG.redShade} />
        </g>
        <path
          d="M65 91 L65 104"
          stroke={NAG.ink}
          strokeWidth={1.5}
          strokeLinecap="round"
        />
        <rect x={47} y={102} width={36} height={2.4} fill={NAG.ink} />
        <path d={HOOD} fill={NAG.red} />
        <g clipPath={`url(#${uid}-hood)`}>
          <rect x={65} y={80} width={25} height={16} fill={NAG.redShade} />
          <path
            d="M50 86 L54 91 M78 86 L75 91 M58 90 L60 92"
            stroke={NAG.redShade}
            strokeWidth={1}
            fill="none"
          />
        </g>
        <path
          d={HOOD}
          fill="none"
          stroke={NAG.ink}
          strokeWidth={1.1}
          strokeLinejoin="round"
        />
        {[-1, 1].map((s) => {
          const d = `M${65 + s * 4.5} 91.5 Q${65 + s * 6.5} 95 ${65 + s * 5.5} 100`;
          return (
            <g key={s} fill="none" strokeLinecap="round">
              <path d={d} stroke={NAG.ink} strokeWidth={2.6} />
              <path d={d} stroke="#fff" strokeWidth={1.2} />
            </g>
          );
        })}
        {/* Left arm resting; right arm waving */}
        {arm(50, 89, 44, 101)}
        <g className="a-wave" style={spinOrigin(80, 89)}>
          {arm(80, 89, 92, 67)}
        </g>
        {/* Head */}
        <rect x={61.5} y={80} width={7} height={7} fill={NAG.skinShade} />
        <path d={FACE} fill={NAG.skin} />
        <g clipPath={`url(#${uid}-face)`}>
          <path d={BANGS} fill={NAG.skinShade} transform="translate(1.5 3.5)" />
        </g>
        <path
          d={FACE}
          fill="none"
          stroke={NAG.ink}
          strokeWidth={1.6}
          strokeLinejoin="round"
        />
        {[48.5, 81.5].map((x) => (
          <ellipse
            key={x}
            cx={x}
            cy={72.5}
            rx={5.5}
            ry={2}
            fill={NAG.red}
            fillOpacity={0.22}
          />
        ))}
        <Eye x={52} side={-1} />
        <Eye x={78} side={1} />
        <path
          d="M61.5 76 Q66 78.2 69 74.3"
          fill="none"
          stroke={NAG.ink}
          strokeWidth={1.7}
          strokeLinecap="round"
        />
        {/* Bangs, shine, parting */}
        <path d={BANGS} fill={NAG.hair} />
        <g clipPath={`url(#${uid}-bangs)`}>
          <path
            d="M42.95 40.2 A26 26 0 0 1 61.4 28.3"
            fill="none"
            stroke={NAG.grey}
            strokeWidth={2.2}
            strokeDasharray="6 3"
          />
          <path d="M78 40 L90 44 L82 46 Z" fill={NAG.ink} />
        </g>
        {[LOCK_R, LOCK_L].map((d) => (
          <path
            key={d}
            d={d}
            fill={NAG.hair}
            stroke={NAG.ink}
            strokeWidth={1.2}
            strokeLinejoin="round"
          />
        ))}
        <path d={AHOGE} fill={NAG.hair} />
        {[
          [56.5, 49.5, 46, 48.7],
          [73.5, 49.5, 84, 48.7],
        ].map(([x1, y1, x2, y2]) => (
          <g key={x1} strokeLinecap="round">
            <line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={NAG.skin}
              strokeWidth={4}
            />
            <line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={NAG.ink}
              strokeWidth={2}
            />
          </g>
        ))}
        {/* Red sunglasses pushed up onto her hairline */}
        <g transform="translate(65 27.5) rotate(-6) scale(0.8)">
          {[-1, 1].map((s) => (
            <path
              key={`a${s}`}
              d={`M${s * 24} -5 L${s * 29} -2`}
              stroke={NAG.ink}
              strokeWidth={4.4}
              strokeLinecap="round"
            />
          ))}
          {[-1, 1].map((s) => (
            <path
              key={`b${s}`}
              d={`M${s * 24} -5 L${s * 29} -2`}
              stroke={NAG.red}
              strokeWidth={2.2}
              strokeLinecap="round"
            />
          ))}
          <path
            d="M-4 -3 Q0 -6 4 -3"
            fill="none"
            stroke={NAG.ink}
            strokeWidth={4.4}
            strokeLinecap="round"
          />
          <path
            d="M-4 -3 Q0 -6 4 -3"
            fill="none"
            stroke={NAG.red}
            strokeWidth={2.2}
            strokeLinecap="round"
          />
          {[-1, 1].map((s) => (
            <g key={`l${s}`}>
              <path
                d={lensPath(s)}
                fill={NAG.lens}
                stroke={NAG.ink}
                strokeWidth={5.4}
                strokeLinejoin="round"
              />
              <path
                d={lensPath(s)}
                fill="none"
                stroke={NAG.red}
                strokeWidth={3.2}
                strokeLinejoin="round"
              />
              <path
                d={`M${s * 13.5 - 6} -3.5 L${s * 13.5 - 2.5} -5.5`}
                stroke="#fff"
                strokeOpacity={0.85}
                strokeWidth={1.5}
                strokeLinecap="round"
              />
            </g>
          ))}
        </g>
        {/* White star clip */}
        <g transform="translate(41 42) rotate(-14) scale(8)">
          <path
            d={STAR}
            fill="none"
            stroke={NAG.ink}
            strokeWidth={0.4}
            strokeLinejoin="round"
          />
          <path
            d={STAR}
            fill="#fff"
            stroke={NAG.ink}
            strokeWidth={0.14}
            strokeLinejoin="round"
          />
        </g>
      </g>
    </svg>
  );
}
