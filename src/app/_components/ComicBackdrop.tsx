import styles from "./ComicBackdrop.module.css";

export default function ComicBackdrop() {
  return (
    <div className={styles.backdrop} aria-hidden="true">
      <div className={styles.sky} />
      <div className={styles.stardust} />
      <div className={styles.stardust} />
      <div className={styles.incident}>
        <div className={styles.smoke}>
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className={styles.city} />
        <div className={styles.helicopter}>
          <div className={styles.beam} />
          <svg viewBox="0 0 160 80">
            <g stroke="currentColor" fill="none" strokeWidth="4">
              <path d="M96 13v17M80 59l-5 12m39-12 6 12M62 71h66l8-4" />
              <circle cx="14" cy="34" r="10" strokeWidth="2" />
            </g>
            <path d="M13 38 7 17h7l9 15 38 6 14-15h32l10 6q22 1 30 22 4 12-24 12H87Q68 62 58 47L17 39l-9 9H4Z" />
            <path className={styles.rotor} d="M32 11h127v4H32Z" />
            <path
              className={styles.tailRotor}
              d="M3 32h22v4H3zM12 23h4v22h-4z"
            />
          </svg>
        </div>
        <div className={styles.tower} />
        <div className={styles.moon}>
          <svg className={styles.hero} viewBox="0 0 180 144">
            <path
              className={styles.farWing}
              fill="#283853"
              d="M106 77Q122 44 107 24L96 0Q93 17 98 28L90 17Q88 36 95 46L87 36Q86 63 106 77Z"
            />
            {/* Mane, tail and galloping legs */}
            <path d="M53 83C34 57 21 90 1 66Q6 86 26 86L14 91Q32 97 42 87L38 97Z" />
            <path d="M55 90 40 105 23 104 9 120 15 122 27 112 54 114 73 97ZM63 91 49 114 52 132 40 141 39 134 44 129 36 111 46 92Z" />
            <path d="M101 88 134 86 147 103 144 115 137 112 139 105 130 96 106 101ZM112 82 140 73 162 86 169 96 161 97 155 90 139 84 122 97Z" />
            <path d="M41 96Q38 70 62 69L92 73Q104 71 110 57L103 60Q107 48 119 44L110 42 135 32 141 24 144 35 153 39 176 16 158 45 168 61 160 68 144 57 135 55Q128 67 130 84Q128 105 99 104L72 98Q53 109 41 96Z" />
            <path d="M149 45 155 46 152 49Z" fill="#d7efff" />
            <g transform="translate(12 1) scale(.77)">
              <path
                className={styles.cape}
                d="M97 23C72 20 60 47 37 36Q16 24 1 43Q15 40 22 56C39 82 65 73 86 50L97 34Z"
              />
              <path d="M90 24 92 18Q87 2 100 2Q109 3 109 13L112 17 108 17 106 22 100 22 101 26 113 32 119 52 141 64 138 71 111 59 103 46 93 77 112 91 101 120 109 127 91 127 98 98 72 89Q63 83 74 70L82 43 70 60 61 55 74 31Z" />
            </g>
            <path
              d="M116 53Q135 83 159 62"
              fill="none"
              stroke="#080e20"
              strokeWidth="2"
            />
            <g className={styles.nearWing}>
              <path
                d="M110 81Q100 49 76 47Q42 44 13 12Q17 34 40 48L9 32Q19 53 46 61L14 54Q32 72 58 73L35 76Q58 88 83 81Q98 90 110 81Z"
                stroke="#d8eaff"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <path
                d="M99 73Q85 57 53 55Q84 61 99 73M90 75Q72 65 47 66Q72 69 90 75"
                fill="#93b4dc"
              />
            </g>
          </svg>
        </div>
        <div className={styles.burning}>
          <div className={styles.interior} />
          <div className={styles.structure} />
          <div className={styles.leftFlames} />
          <div className={styles.rightFlames} />
          <div className={styles.windowFlames} />
          <div className={styles.embers} />
        </div>
        <div className={styles.lookout}>
          <svg viewBox="0 0 108 110" fill="#090b1c">
            <path
              className={styles.tatteredCape}
              d="M45 26Q76 9 105 46L86 39 108 70 85 61 101 91 65 74 73 90 48 69Z"
            />
            <path d="M27 19 23 5 35 13 44 10 54 0 49 21 44 27 65 16 60 32 73 48 69 65 62 66 63 50 51 42 47 60 60 72 68 99 78 105 78 110 56 110 50 87 36 75 26 88 20 110H1L3 105 11 101 15 78 25 60 21 44 14 59 11 71 4 67 5 53 14 31 8 19 29 28Z" />
            <path d="M27 19 39 23 30 24Z" fill="#ff684d" />
            <path
              d="M25 60 21 44 14 59M8 19 29 28M27 19 23 5 35 13"
              fill="none"
              stroke="#ff995c"
              strokeWidth="1.5"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
