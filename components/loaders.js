const Svg = ({ box = "0 0 24 24", children }) => (
  <svg width="15" height="15" viewBox={box} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);
const square = "M442.5 233.9c0-6.4-5.2-11.6-11.6-11.6h-197c-6.4 0-11.6 5.2-11.6 11.6v197c0 6.4 5.2 11.6 11.6 11.6h197c6.4 0 11.6-5.2 11.6-11.7v-197z";

export const LOADER_ICONS = {
  Fabric: <Svg><path strokeWidth="23" transform="matrix(.08671 0 0 .0867 -49.8 -56)" d="m820 761-85.6-87.6c-4.6-4.7-10.4-9.6-25.9 1-19.9 13.6-8.4 21.9-5.2 25.4 8.2 9 84.1 89 97.2 104 2.5 2.8-20.3-22.5-6.5-39.7 5.4-7 18-12 26-3 6.5 7.3 10.7 18-3.4 29.7-24.7 20.4-102 82.4-127 103-12.5 10.3-28.5 2.3-35.8-6-7.5-8.9-30.6-34.6-51.3-58.2-5.5-6.3-4.1-19.6 2.3-25 35-30.3 91.9-73.8 111.9-90.8" /></Svg>,
  Forge: <Svg><path strokeWidth="2" d="M2 7.5h8v-2h12v2s-7 3.4-7 6 3.1 3.1 3.1 3.1l.9 3.9H5l1-4.1s3.8.1 4-2.9c.2-2.7-6.5-.7-8-6" /></Svg>,
  NeoForge: <Svg box="0 0 100 100"><path strokeWidth="8.33" d="M61.098 32.028V6.529L84.001 26.74v52.944L50.38 93.608 16.759 79.684V26.74L39.662 6.529v25.499m.143-6.601h21.15M34.23 54.498v7.815m31.54-7.815v7.815m-18.735 15.32h6.692M21.719 51.608 6.492 44.885m15.227 18.697L6.492 70.305m72.551-18.697 15.227-6.723M79.043 63.582l15.227 6.723" /></Svg>,
  Quilt: (
    <Svg>
      <path strokeWidth="65.6" transform="matrix(.03053 0 0 .03046 -3.2 -3.2)" d={square} />
      <path strokeWidth="65.6" transform="matrix(.03053 0 0 .03046 -3.2 7)" d={square} />
      <path strokeWidth="65.6" transform="matrix(.03053 0 0 .03046 6.9 -3.2)" d={square} />
      <path strokeWidth="70.4" transform="rotate(45 3.5 24)scale(.02843 .02835)" d="M442.5 234.8c0-7-5.6-12.5-12.5-12.5H234.7c-6.8 0-12.4 5.6-12.4 12.5V430c0 6.9 5.6 12.5 12.4 12.5H430c6.9 0 12.5-5.6 12.5-12.5z" />
    </Svg>
  ),
};
