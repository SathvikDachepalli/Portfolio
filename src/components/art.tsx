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

export function ControllerArt({ className, title }: ArtProps) {
  const id = useId().replace(/:/g, "");
  return (
    <svg {...svgProps(title, className)}>
      <defs>
        <radialGradient id={`${id}-glow`}>
          <stop
            offset="0%"
            style={{ stopColor: "rgb(var(--accent-fill))" }}
            stopOpacity={0.45}
          />
          <stop
            offset="100%"
            style={{ stopColor: "rgb(var(--accent-fill))" }}
            stopOpacity={0}
          />
        </radialGradient>
      </defs>
      <circle
        cx={200}
        cy={215}
        r={170}
        fill={`url(#${id}-glow)`}
        className="a-pulse"
      />
      {/* Pixels drifting up, like a game's loot spilling out. */}
      {[
        [110, 130, 0],
        [290, 120, 1.3],
        [235, 90, 2.4],
        [160, 100, 3.1],
      ].map(([x, y, d], i) => (
        <rect
          key={i}
          x={x}
          y={y}
          width={9}
          height={9}
          className="f-acc a-float"
          style={{ animationDelay: `${d}s` }}
        />
      ))}
      {/* Bumpers */}
      <path
        d="M112 172 C112 150 150 146 168 158 L160 176 Z"
        className="f-elev2"
      />
      <path
        d="M288 172 C288 150 250 146 232 158 L240 176 Z"
        className="f-elev2"
      />
      {/* Body */}
      <path
        d="M118 168 C92 168 72 198 64 248 C58 284 82 302 104 292 C124 282 134 264 154 258 L246 258 C266 264 276 282 296 292 C318 302 342 284 336 248 C328 198 308 168 282 168 Z"
        className="f-elev2 s-ink"
        strokeOpacity={0.35}
        strokeWidth={2.5}
      />
      {/* Touch strip */}
      <rect x={176} y={186} width={48} height={22} rx={8} className="f-elev" />
      {/* Left stick and d-pad */}
      <circle cx={132} cy={206} r={20} className="f-elev" />
      <circle cx={132} cy={206} r={12} className="f-soft" fillOpacity={0.55} />
      <g className="f-soft" fillOpacity={0.7}>
        <rect x={160} y={232} width={9} height={28} rx={3} />
        <rect x={150.5} y={241.5} width={28} height={9} rx={3} />
      </g>
      {/* Right stick and face buttons */}
      <circle cx={236} cy={246} r={18} className="f-elev" />
      <circle cx={236} cy={246} r={11} className="f-soft" fillOpacity={0.55} />
      <circle cx={268} cy={188} r={9.5} className="f-acc a-press" />
      <circle cx={290} cy={206} r={9.5} className="f-soft" fillOpacity={0.55} />
      <circle cx={246} cy={206} r={9.5} className="f-soft" fillOpacity={0.55} />
      <circle cx={268} cy={224} r={9.5} className="f-soft" fillOpacity={0.55} />
    </svg>
  );
}

export function BikeArt({ className, title }: ArtProps) {
  const wheel = (cx: number, cy: number) => (
    <g>
      <circle
        cx={cx}
        cy={cy}
        r={46}
        fill="none"
        className="s-ink"
        strokeWidth={9}
        strokeOpacity={0.9}
      />
      <circle
        cx={cx}
        cy={cy}
        r={37}
        fill="none"
        className="s-soft"
        strokeWidth={1.5}
        strokeOpacity={0.5}
      />
      <g className="a-spin" style={spinOrigin(cx, cy)}>
        {[0, 45, 90, 135].map((a) => (
          <line
            key={a}
            x1={cx}
            y1={cy - 37}
            x2={cx}
            y2={cy + 37}
            className="s-soft"
            strokeWidth={2}
            strokeOpacity={0.75}
            transform={`rotate(${a} ${cx} ${cy})`}
          />
        ))}
        <circle cx={cx + 24} cy={cy} r={3} className="f-acc" />
      </g>
      <circle
        cx={cx}
        cy={cy}
        r={8}
        className="f-elev2 s-soft"
        strokeWidth={2}
      />
    </g>
  );
  return (
    <svg {...svgProps(title, className)}>
      <g transform="translate(20 22) scale(0.9)">
        {/* Road, scrolling under the wheels */}
        <line
          x1={0}
          y1={312}
          x2={400}
          y2={312}
          className="s-soft"
          strokeWidth={2}
          strokeOpacity={0.4}
        />
        <line
          x1={0}
          y1={330}
          x2={400}
          y2={330}
          className="s-soft a-road"
          strokeWidth={3}
          strokeOpacity={0.55}
          strokeDasharray="24 24"
        />
        <g className="a-bob">
          {/* Exhaust */}
          <path
            d="M205 236 C170 254 120 250 70 242"
            fill="none"
            className="s-soft"
            strokeWidth={10}
            strokeLinecap="round"
            strokeOpacity={0.85}
          />
          {wheel(120, 266)}
          {wheel(292, 266)}
          {/* Fork and bars */}
          <line
            x1={292}
            y1={266}
            x2={264}
            y2={170}
            className="s-ink"
            strokeWidth={6}
            strokeLinecap="round"
            strokeOpacity={0.9}
          />
          <path
            d="M264 170 L246 150 L226 146"
            fill="none"
            className="s-ink"
            strokeWidth={6}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeOpacity={0.9}
          />
          {/* Frame, swing arm */}
          <line
            x1={120}
            y1={266}
            x2={204}
            y2={248}
            className="s-ink"
            strokeWidth={6}
            strokeLinecap="round"
            strokeOpacity={0.9}
          />
          <line
            x1={150}
            y1={196}
            x2={120}
            y2={266}
            className="s-ink"
            strokeWidth={5}
            strokeLinecap="round"
            strokeOpacity={0.9}
          />
          {/* Engine */}
          <rect
            x={172}
            y={196}
            width={68}
            height={54}
            rx={9}
            className="f-elev2 s-soft"
            strokeWidth={2}
          />
          {[210, 220, 230].map((y) => (
            <line
              key={y}
              x1={182}
              y1={y - 8}
              x2={230}
              y2={y - 8}
              className="s-soft"
              strokeWidth={2}
              strokeOpacity={0.45}
            />
          ))}
          <circle
            cx={206}
            cy={236}
            r={8}
            className="f-bg s-soft"
            strokeWidth={2}
          />
          {/* Tank, seat, headlight */}
          <path
            d="M166 182 C172 150 238 148 256 172 L244 196 L176 198 Z"
            className="f-acc"
          />
          <path
            d="M104 196 C112 180 160 176 170 184 L168 200 L102 202 Z"
            className="f-soft"
            fillOpacity={0.7}
          />
          <circle
            cx={278}
            cy={176}
            r={13}
            className="f-bg s-acc"
            strokeWidth={4}
          />
          <circle cx={278} cy={176} r={5} className="f-acc a-pulse" />
        </g>
      </g>
    </svg>
  );
}

export function CafeArt({ className, title }: ArtProps) {
  return (
    <svg {...svgProps(title, className)}>
      {[
        [172, 0],
        [200, 1.2],
        [228, 2.3],
      ].map(([x, d], i) => (
        <path
          key={i}
          d={`M${x} 168 C${x - 14} 150 ${x + 14} 136 ${x} 118 C${x - 12} 102 ${x + 10} 90 ${x} 76`}
          fill="none"
          className="s-soft a-steam"
          strokeWidth={5}
          strokeLinecap="round"
          style={{ animationDelay: `${d}s` }}
        />
      ))}
      {/* Saucer, cup, handle */}
      <ellipse cx={200} cy={322} rx={118} ry={17} className="f-elev2" />
      <ellipse cx={200} cy={318} rx={92} ry={11} className="f-elev" />
      <path
        d="M262 222 C312 214 316 276 256 278"
        fill="none"
        className="s-ink"
        strokeWidth={11}
        strokeLinecap="round"
        strokeOpacity={0.55}
      />
      <path
        d="M128 202 L272 202 L256 292 Q252 316 228 316 L172 316 Q148 316 144 292 Z"
        className="f-elev2 s-ink"
        strokeOpacity={0.35}
        strokeWidth={2.5}
      />
      <ellipse cx={200} cy={202} rx={72} ry={15} className="f-elev" />
      <ellipse
        cx={200}
        cy={204}
        rx={62}
        ry={11}
        className="f-acc"
        fillOpacity={0.35}
      />
      {/* Latte leaf */}
      <path
        d="M200 196 C186 200 182 207 200 212 C218 207 214 200 200 196 Z"
        className="f-ink"
        fillOpacity={0.85}
      />
      <line
        x1={200}
        y1={196}
        x2={200}
        y2={213}
        className="s-acc"
        strokeWidth={1.5}
        strokeOpacity={0.9}
      />
      <path
        d="M152 244 L248 244"
        className="s-ink"
        strokeWidth={2}
        strokeOpacity={0.12}
      />
    </svg>
  );
}

export function CharminarArt({ className, title }: ArtProps) {
  const minaret = (x: number) => (
    <g>
      <rect
        x={x}
        y={134}
        width={22}
        height={196}
        className="f-elev2 s-ink"
        strokeOpacity={0.3}
        strokeWidth={2}
      />
      <rect
        x={x - 5}
        y={196}
        width={32}
        height={8}
        className="f-soft"
        fillOpacity={0.55}
      />
      <rect
        x={x - 5}
        y={150}
        width={32}
        height={8}
        className="f-soft"
        fillOpacity={0.55}
      />
      <ellipse
        cx={x + 11}
        cy={122}
        rx={14}
        ry={16}
        className="f-elev2 s-ink"
        strokeOpacity={0.3}
        strokeWidth={2}
      />
      <path
        d={`M${x + 11} 106 L${x + 11} 90`}
        className="s-soft"
        strokeWidth={3}
        strokeLinecap="round"
      />
      <circle cx={x + 11} cy={88} r={3.5} className="f-acc" />
    </g>
  );
  return (
    <svg {...svgProps(title, className)}>
      <circle cx={306} cy={104} r={26} className="f-acc" fillOpacity={0.9} />
      <g className="a-cloud">
        <ellipse
          cx={190}
          cy={96}
          rx={36}
          ry={10}
          className="f-soft"
          fillOpacity={0.25}
        />
        <ellipse
          cx={214}
          cy={88}
          rx={24}
          ry={9}
          className="f-soft"
          fillOpacity={0.25}
        />
      </g>
      <g
        className="a-cloud"
        style={{
          animationDuration: "19s",
          animationDirection: "alternate-reverse",
        }}
      >
        <ellipse
          cx={168}
          cy={136}
          rx={28}
          ry={7}
          className="f-soft"
          fillOpacity={0.18}
        />
      </g>
      {/* Main block, upper gallery and small domes */}
      <rect
        x={126}
        y={206}
        width={148}
        height={124}
        className="f-elev2 s-ink"
        strokeOpacity={0.3}
        strokeWidth={2}
      />
      <rect
        x={138}
        y={176}
        width={124}
        height={30}
        className="f-elev2 s-ink"
        strokeOpacity={0.3}
        strokeWidth={2}
      />
      {[150, 175, 200, 225, 250].map((x) => (
        <path
          key={x}
          d={`M${x - 9} 176 C${x - 9} 160 ${x + 9} 160 ${x + 9} 176 Z`}
          className="f-soft"
          fillOpacity={0.6}
        />
      ))}
      {[154, 182, 210, 238].map((x) => (
        <path
          key={x}
          d={`M${x - 8} 204 L${x - 8} 190 Q${x} 180 ${x + 8} 190 L${x + 8} 204 Z`}
          className="f-bg"
        />
      ))}
      {/* Arches */}
      <path
        d="M170 330 L170 262 Q200 224 230 262 L230 330 Z"
        className="f-bg"
      />
      <path
        d="M140 330 L140 276 Q151 256 162 276 L162 330 Z"
        className="f-bg"
      />
      <path
        d="M238 330 L238 276 Q249 256 260 276 L260 330 Z"
        className="f-bg"
      />
      {minaret(104)}
      {minaret(274)}
      <line
        x1={70}
        y1={330}
        x2={330}
        y2={330}
        className="s-soft"
        strokeWidth={2}
        strokeOpacity={0.5}
      />
    </svg>
  );
}

/** NAG, the Nagatha mascot: messy black hair, red sunglasses pushed up, white star clip, red hoodie. */
export function NagArt({ className, title }: ArtProps) {
  const RED = "#E5202E";
  const INK = "#14121A";
  const SKIN = "#F7D7C4";
  return (
    <svg {...svgProps(title, className)} preserveAspectRatio="xMidYMid meet">
      <ellipse
        cx={200}
        cy={372}
        rx={84}
        ry={9}
        fill="#000"
        fillOpacity={0.35}
      />
      <g className="a-bob">
        {/* Boots, legs, skirt */}
        <rect x={160} y={330} width={20} height={32} rx={4} fill={INK} />
        <rect x={220} y={330} width={20} height={32} rx={4} fill={INK} />
        <path
          d="M150 358 Q150 346 164 346 L184 346 L184 362 L148 362 Z"
          fill={INK}
        />
        <path
          d="M250 358 Q250 346 236 346 L216 346 L216 362 L252 362 Z"
          fill={INK}
        />
        <rect x={148} y={359} width={36} height={4} rx={2} fill={RED} />
        <rect x={216} y={359} width={36} height={4} rx={2} fill={RED} />
        <path d="M146 286 L254 286 L276 334 L124 334 Z" fill={INK} />
        <path d="M124 334 L276 334 L276 341 L124 341 Z" fill={RED} />
        {[166, 188, 212, 234].map((x) => (
          <line
            key={x}
            x1={x}
            y1={288}
            x2={x + (x < 200 ? -10 : 10)}
            y2={333}
            stroke="#fff"
            strokeOpacity={0.08}
            strokeWidth={2}
          />
        ))}
        {/* Hoodie body and hood */}
        <path
          d="M150 236 Q150 214 172 212 L228 212 Q250 214 250 236 L254 292 L146 292 Z"
          fill={RED}
        />
        <path
          d="M168 214 Q200 236 232 214 Q238 204 226 202 L174 202 Q162 204 168 214 Z"
          fill="#B5151F"
        />
        <path d="M168 262 L232 262 L238 290 L162 290 Z" fill="#B5151F" />
        <line
          x1={190}
          y1={224}
          x2={188}
          y2={252}
          stroke="#fff"
          strokeWidth={3}
          strokeLinecap="round"
        />
        <line
          x1={210}
          y1={224}
          x2={212}
          y2={252}
          stroke="#fff"
          strokeWidth={3}
          strokeLinecap="round"
        />
        {/* Left arm (resting) */}
        <path
          d="M152 232 Q128 244 124 282 L142 286 Q146 258 160 248 Z"
          fill={RED}
        />
        <circle cx={133} cy={290} r={11} fill={SKIN} />
        {/* Right arm (waving) */}
        <g className="a-wave" style={spinOrigin(246, 236)}>
          <path
            d="M248 232 Q282 232 296 196 L278 188 Q268 214 244 214 Z"
            fill={RED}
          />
          <circle cx={288} cy={184} r={12} fill={SKIN} />
        </g>
        {/* Back hair */}
        <path
          d="M118 150 C112 80 160 52 200 52 C240 52 288 80 282 150 L286 214 L262 186 L256 230 L238 178 L162 178 L144 230 L138 186 L114 214 Z"
          fill={INK}
        />
        {/* Head */}
        <ellipse cx={200} cy={152} rx={76} ry={68} fill={SKIN} />
        {/* Bangs */}
        <path
          d="M126 134 C128 90 168 70 200 70 C236 70 274 92 274 134 L256 118 L244 138 L226 112 L206 140 L190 110 L172 138 L156 114 L142 142 Z"
          fill={INK}
        />
        {/* Ahoge */}
        <path d="M198 72 L214 40 L222 76 Z" fill={INK} />
        {/* Sunglasses pushed up */}
        <g transform="rotate(-6 200 92)">
          <rect
            x={140}
            y={78}
            width={52}
            height={26}
            rx={10}
            fill={RED}
            stroke={INK}
            strokeWidth={4}
          />
          <rect
            x={208}
            y={78}
            width={52}
            height={26}
            rx={10}
            fill={RED}
            stroke={INK}
            strokeWidth={4}
          />
          <line
            x1={192}
            y1={90}
            x2={208}
            y2={90}
            stroke={INK}
            strokeWidth={4}
          />
          <path
            d="M148 84 L170 84"
            stroke="#fff"
            strokeOpacity={0.55}
            strokeWidth={3}
            strokeLinecap="round"
          />
          <path
            d="M216 84 L238 84"
            stroke="#fff"
            strokeOpacity={0.55}
            strokeWidth={3}
            strokeLinecap="round"
          />
        </g>
        {/* Star clip */}
        <path
          d="M142 112 L146.6 122 L157.4 123.2 L149.4 130.6 L151.6 141.2 L142 135.8 L132.4 141.2 L134.6 130.6 L126.6 123.2 L137.4 122 Z"
          fill="#fff"
          stroke={INK}
          strokeWidth={2.5}
          strokeLinejoin="round"
        />
        {/* Side locks over the face */}
        <path d="M124 140 L136 214 L154 150 Z" fill={INK} />
        <path d="M276 140 L264 214 L246 150 Z" fill={INK} />
        {/* Eyes */}
        {[170, 230].map((x) => (
          <g key={x} className="a-blink">
            <ellipse cx={x} cy={160} rx={15} ry={19} fill={INK} />
            <ellipse cx={x} cy={168} rx={11} ry={11} fill={RED} />
            <ellipse cx={x - 4} cy={152} rx={5} ry={6} fill="#fff" />
            <circle cx={x + 5} cy={170} r={2.6} fill="#fff" />
          </g>
        ))}
        <line
          x1={152}
          y1={134}
          x2={184}
          y2={140}
          stroke={INK}
          strokeWidth={5}
          strokeLinecap="round"
        />
        <line
          x1={248}
          y1={134}
          x2={216}
          y2={140}
          stroke={INK}
          strokeWidth={5}
          strokeLinecap="round"
        />
        <ellipse
          cx={150}
          cy={184}
          rx={10}
          ry={5}
          fill={RED}
          fillOpacity={0.35}
        />
        <ellipse
          cx={250}
          cy={184}
          rx={10}
          ry={5}
          fill={RED}
          fillOpacity={0.35}
        />
        {/* Smirk with a fang */}
        <path
          d="M186 192 Q202 204 222 188"
          fill="none"
          stroke={INK}
          strokeWidth={4}
          strokeLinecap="round"
        />
        <path
          d="M214 194 L220 188 L221 199 Z"
          fill="#fff"
          stroke={INK}
          strokeWidth={1.5}
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
