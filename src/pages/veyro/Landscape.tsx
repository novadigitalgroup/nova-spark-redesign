export function Landscape({ outer = false }) {
  return (
    <div aria-hidden className={outer ? "sky panorama" : "sky"}>
      <div className="orb" />
      <svg viewBox="0 0 1400 720" preserveAspectRatio="none">
        <path
          fill="var(--far)"
          d="M0 279Q161 418 340 353T650 348T902 345T1205 330Q1300 355 1400 240V720H0Z"
        />
        <path
          fill="var(--ridge)"
          d="M0 217C207 286 195 403 480 384S728 312 890 373S1262 246 1400 297V720H0Z"
        />
        <path fill="var(--lake)" d="M0 403H1400V720H0Z" />
        <path
          fill="#fff5c3"
          opacity=".7"
          d="M1110 407h163l-124 6 80 2-142 10 101-12zm32 25h75l-43 4zm-58 13h106l-57 5z"
        />
        <path
          fill="var(--middle)"
          d="M0 294C120 304 106 379 243 400L395 442H0ZM1400 313C1302 339 1296 431 1038 456L1400 461Z"
        />
        <path
          fill="var(--near)"
          d="M0 365C163 387 162 481 400 511S654 582 697 720H0ZM1400 400C1280 411 1260 516 1105 551S924 633 758 720H1400Z"
        />
        <path
          fill="var(--front)"
          d="M0 467C175 508 87 560 303 630L640 720H0ZM1400 518C1257 538 1304 659 996 720H1400Z"
        />
      </svg>
      <svg
        className="birds"
        viewBox="0 0 140 65"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <path d="M2 14q8-2 12 3 2-7 11-9M34 49q11-5 19 3 5-12 17-13M90 25q9-4 16 2 3-9 13-11" />
      </svg>
    </div>
  );
}
