/* KUBREX wordmark redrawn as native SVG paths (no raster image), so each piece can be animated. */
const FRAME = "M53.2 20.8 493.8 20.8 493.8 25.8 484.0 59.8 497.2 71.0 517.8 59.8 528.2 21.0 561.5 20.8 562.0 22.8 549.0 70.8 519.2 88.0 539.0 105.0 529.8 140.5 524.5 155.8 491.2 155.0 501.8 116.2 488.8 105.2 468.2 117.0 458.8 152.8 456.8 155.8 16.5 155.8 16.0 153.2 28.0 109.5 40.2 102.0 41.5 102.2 41.5 103.5 30.2 142.2 31.0 145.0 441.0 145.0 442.8 142.0 449.8 115.2 435.2 114.8 437.0 106.0 438.2 104.2 466.8 88.5 449.2 73.8 447.0 70.0 450.0 61.8 465.0 60.8 472.8 33.2 472.8 32.0 471.0 31.2 62.0 31.5 59.0 38.0 46.2 86.5 44.2 88.8 35.8 88.8 34.2 86.8 51.0 25.8 53.2 21.0Z";
const LETTERS = ["M67.0 38.0 91.5 38.8 81.0 79.0 110.0 62.5 117.2 38.0 141.5 38.5 133.0 71.2 115.0 81.8 124.8 90.2 127.0 93.8 116.0 133.8 113.8 138.2 90.2 138.2 89.2 137.2 99.0 102.8 98.8 100.2 92.2 95.0 73.2 105.2 64.0 138.0 39.0 137.8 50.0 97.2 62.8 89.5 54.0 88.8 52.8 87.2 63.0 49.0 67.0 38.2Z", "M147.2 38.0 171.0 38.0 172.0 40.0 151.8 112.8 139.0 120.0 139.0 121.2 174.0 121.0 197.0 38.5 222.0 38.5 199.0 124.2 197.0 126.8 177.0 138.0 138.2 138.2 123.0 126.0 146.0 39.5 147.2 38.2Z", "M228.0 38.0 283.8 38.0 299.2 50.5 293.8 71.5 276.0 81.8 287.8 92.2 279.2 124.8 257.2 138.0 200.0 137.8 211.0 97.0 223.5 89.8 223.5 88.8 215.0 88.8 213.8 86.8 226.0 41.5 228.0 38.2ZM248.8 55.0 246.0 61.5 242.0 79.0 271.0 62.2 272.0 55.0 249.0 55.0ZM252.0 95.0 234.0 105.5 230.0 119.5 230.5 121.2 255.0 120.5 260.0 101.0 252.2 95.0Z", "M308.2 38.0 364.2 38.0 379.8 50.8 374.0 71.8 356.2 82.2 367.0 91.0 368.2 93.8 355.5 138.0 331.0 138.0 340.2 102.8 340.0 100.2 333.5 95.0 316.0 104.0 314.2 106.0 305.8 137.8 280.5 137.5 291.5 97.5 304.0 89.8 303.5 88.5 295.5 88.8 294.2 87.2 305.0 46.5 308.2 38.2ZM329.5 55.0 327.0 59.8 322.2 78.8 349.8 64.0 351.8 61.0 352.5 55.0 329.8 55.0Z", "M407.5 38.0 463.0 38.0 464.0 39.2 459.0 55.0 409.8 55.0 408.2 57.5 403.0 79.8 444.5 80.0 444.8 81.0 416.8 96.8 398.0 97.0 391.5 120.8 440.0 121.2 441.0 123.0 437.0 137.2 435.8 138.2 380.5 138.2 364.8 125.8 380.0 68.5 381.2 67.2 391.8 66.8 383.0 59.0 385.0 51.0 407.5 38.2Z"];

export default function LoaderMark() {
  return (
    <svg className="loader-mark" viewBox="8 12 562 152" aria-hidden="true" focusable="false">
      <defs>
        {/* Splits the frame into the X (right of a slanted cut) and everything else */}
        <clipPath id="lm-clip-x"><polygon points="476,0 580,0 580,170 440,170" /></clipPath>
        <clipPath id="lm-clip-rest"><polygon points="0,0 477,0 441,170 0,170" /></clipPath>
        <mask id="loader-shine-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="580" height="170">
          <path d={FRAME} fill="#fff" fillRule="evenodd" />
          {LETTERS.map((d, i) => <path key={i} d={d} fill="#fff" fillRule="evenodd" />)}
        </mask>
        <linearGradient id="loader-shine-grad" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".95" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* faint ghost of the full mark */}
      <g className="lm-ghost">
        <path d={FRAME} fillRule="evenodd" />
        {LETTERS.map((d, i) => <path key={i} d={d} fillRule="evenodd" />)}
      </g>

      {LETTERS.map((d, i) => (
        <path key={i} className="lm-letter" style={{ "--i": i }} d={d} fillRule="evenodd" />
      ))}

      <g clipPath="url(#lm-clip-x)">
        <path className="lm-x" d={FRAME} fillRule="evenodd" />
      </g>

      <g clipPath="url(#lm-clip-rest)">
        <path className="lm-frame" d={FRAME} pathLength="1" fillRule="evenodd" />
      </g>

      <g mask="url(#loader-shine-mask)">
        <rect className="lm-shine" x="-120" y="-10" width="150" height="190" fill="url(#loader-shine-grad)" />
      </g>
    </svg>
  );
}
