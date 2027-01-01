// Single-ink illustration. The 500 × 450 drawing scales with the printed page.
const paper = 'var(--paper)';
const ink = 'currentColor';
const keyRows = [
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2],
  [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5],
  [1.8, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.2],
  [2.3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.7],
  [1.6, 1.4, 1.3, 7.4, 1.3, 1.4, 1.6],
];

function Keyboard() {
  return (
    <g>
      <path d="M15 356 110 300 344 334V348L255 408 15 373Z" fill={ink} />
      <path d="M15 355 255 389V404L15 370Z" />
      <path d="M20 364 252 397" strokeWidth="6" strokeDasharray="0.8 3.7" strokeLinecap="butt" />
      <g transform="matrix(1 .145 -.83 .55 104 297)">
        <rect width="240" height="108" rx="4" strokeWidth="2.5" />
        {keyRows.map((row, j) => {
          let x = 9;
          return row.map((units, i) => {
            const left = x;
            x += 13.9 * units;
            const width = 13.9 * units - 2;
            return (
              <g key={i} transform={`translate(${left} ${9 + j * 18.4})`} strokeWidth="1.45">
                <rect x="1" y="3" width={width} height="14" rx="1.3" fill={ink} />
                <rect width={width} height="14" rx="1.3" />
                {units < 5 && <path d="M3 5h3" />}
              </g>
            );
          });
        })}
      </g>
    </g>
  );
}

export default function TerminalMockup({ screen = 'my-aether' }: { screen?: string }) {
  return (
    <svg className="engraving" viewBox="0 0 500 450" aria-hidden="true"
      fill={paper} stroke={ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <pattern id="shading" width="3.2" height="4" patternUnits="userSpaceOnUse">
          <rect width="3.2" height="4" stroke="none" />
          <path d="M1 -1V5" strokeWidth="1.1" />
        </pattern>
        <pattern id="shadow" href="#shading" patternTransform="skewX(55)" />
        <pattern id="vents" width="3.6" height="3.6" patternUnits="userSpaceOnUse">
          <circle cx="1.8" cy="1.8" r=".95" fill={ink} stroke="none" />
        </pattern>
        <pattern id="scan" width="5" height="3" patternUnits="userSpaceOnUse">
          <path d="M0 1H5" stroke={paper} strokeWidth=".8" opacity=".18" />
        </pattern>
        <path id="cords" d="M369 243C475 234 495 279 426 284S361 308 385 326M93 246C4 244 21 286 77 290L108 302" />
      </defs>
      <g transform="translate(3 4)">
        <path d="M88 274 269 229 452 255 451 264 366 307 210 339 61 304Z" fill="url(#shadow)" />
        <use href="#cords" fill="none" strokeWidth="5" />
        <use href="#cords" fill="none" stroke={paper} strokeWidth="1.8" />

        {/* Cabinet, air vents and recessed base */}
        <path d="M112 241 318 257 397 217V266L309 307 113 279Z" fill="url(#shading)" />
        <path d="M112 256 308 283V307L113 279Z" />
        <path d="M121 273 301 298" strokeWidth="1.3" />
        <path d="M305 98 379 63 398 69 409 82V247L404 260 313 299Z" fill="url(#shading)" />
        <path d="M94 65 177 26 386 54 402 69 322 105 111 83Z" strokeWidth="2.6" />
        <path d="M103 70 179 34 387 61 395 66" strokeWidth="1.2" fill="none" />
        {Array.from({ length: 33 }, (_, i) => (
          <path key={i} d={`M${190 + 5.15 * i} ${38 + .69 * i}l-23 11`} strokeWidth="1.8" />
        ))}
        <path d="M386 55 405 67 417 84V243L406 259 391 265 394 86Z" />
        <path d="M394 65 412 79V239L402 251 396 253Z" fill="url(#shading)" />
        <path d="M358 88V275" />
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d={`M${330 + 5.2 * i} ${123 - 2.4 * i}v45m0 64v34`} strokeWidth="2.5" />
        ))}

        {/* CRT, speaker and disk drive */}
        <g transform="matrix(1 .136 0 1 83 62)">
          <rect width="243" height="208" rx="13" strokeWidth="3" />
          <rect x="6" y="6" width="230" height="196" rx="9" strokeWidth="1" />
          <rect x="21" y="20" width="198" height="136" rx="13" strokeWidth="2.4" />
          <path d="M25 26 38 37V139L26 150Z" fill="url(#shading)" />
          <path d="M27 24H215L200 36H41Z" fill="url(#shadow)" />
          <rect x="32" y="30" width="176" height="115" rx="15" fill={ink} />
          <rect x="36" y="34" width="168" height="107" rx="13" fill="url(#scan)" stroke={paper} strokeWidth=".8" />
          <text x="120" y="94" fill={paper} stroke="none" textAnchor="middle"
            fontFamily="var(--mono)" fontSize="21" fontWeight="600">&gt;{screen}_</text>
          <rect x="123" y="172" width="94" height="7" rx="3" fill={ink} />
          <rect x="195" y="183" width="19" height="6" rx="1" strokeWidth="1.5" />
          <rect x="44" y="166" width="36" height="21" fill="url(#vents)" stroke="none" />
          <rect x="21" y="170" width="15" height="15" rx="2" fill={ink} />
          <path d="M24 174l4 4-4 4m5 0h4" fill="none" stroke={paper} strokeWidth="1.5" />
        </g>
        <Keyboard />
        <g transform="matrix(.94 .18 -.65 .86 365 316)">
          <rect x="5" y="4" width="55" height="65" rx="14" fill={ink} />
          <rect width="55" height="65" rx="13" />
          <rect x="7" y="6" width="41" height="19" rx="5" strokeWidth="1.7" />
          <path d="M27 6V25" strokeWidth="1.5" />
          <rect x="16" y="49" width="22" height="7" fill="url(#vents)" stroke="none" />
        </g>
      </g>
    </svg>
  );
}
