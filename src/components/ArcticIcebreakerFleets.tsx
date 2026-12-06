/**
 * Криголамні флоти Росії, США й Китаю: що є станом на кінець 2026 року і що
 * додасться / спишеться до 2034-го.
 *
 * Редакційна інфографіка у стилі PLITKA Analytics (палітра globals.css:
 * --paper #fafaf7, --ink #2a2a2a, --orange #f24c06, --viz-blue #1680e2,
 * --taupe #898270; заголовки --display, текст --sans).
 *
 * Дані: docs/dossiers/arktychnyi-korydor/notes.md + оновлення 06.12.2026:
 * Росія: 45 криголамів, з них 8 атомних (4 старі + 4 пр. 22220);
 *   «Чукотка» (поч. 2027), «Ленінград» (спуск 05.12.2026, план здачі 2028),
 *   «Лідер» (обіцяли 2027 → 2030); списання: «Таймир» (2030), «Вайгач» (2031),
 *   «Ямал» (2033).
 * США (Берегова охорона): 3 полярні (Polar Star з 1976); ICE Pact — 11 нових:
 *   Rauma (1-й у 2028 + 1 без дати), Bollinger (1-й у 2029 + 3 без дати),
 *   Davie (5 у 2032–2034).
 * Китай: 3 полярні; будує 1-й атомний (без дати).
 */

type Lang = "uk" | "en";

const ARIA_UK =
  "Криголамні флоти Росії, США й Китаю до 2034 року. Росія: 8 атомних криголамів у строю (і 37 неатомних); плануються «Чукотка» у 2027, «Ленінград» у 2028 та «Лідер», перенесений із 2027 на 2030 рік; водночас спишуть «Таймир» у 2030, «Вайгач» у 2031 та «Ямал» у 2033 (баланс +3 мінус 3). США: 3 полярні криголами (Polar Star з 1976 року) та 11 нових за ICE Pact — перший Rauma у 2028, перший Bollinger у 2029, п'ять Davie у 2032–2034, ще 1 Rauma і 3 Bollinger без дати. Китай: 3 полярні криголами й перший атомний у будівництві без дати.";

const ARIA_EN =
  "Polar icebreaker fleets of Russia, the US and China through 2034. Russia: 8 nuclear icebreakers in service (plus 37 non-nuclear); Chukotka is due in 2027, Leningrad in 2028 and Lider delayed from 2027 to 2030, while Taymyr (2030), Vaygach (2031) and Yamal (2033) are due to retire (net balance +3 minus 3). US Coast Guard: 3 polar icebreakers (Polar Star since 1976) and 11 new ships under the ICE Pact — first Rauma in 2028, first Bollinger in 2029, five Davie in 2032–2034, plus 1 Rauma and 3 Bollinger with no date. China: 3 polar icebreakers and its first nuclear icebreaker under construction with no delivery date.";

const T = {
  uk: {
    title: "Перегони криголамів: хто чим володіє і що прийде до 2034 року",
    subtitle:
      "Нові російські атомоходи лише замінюють старі (+3 / −3), США замовили 11 суден за ICE Pact, Китай будує перший атомний",
    legActive: "У строю",
    legBuilding: "Будується / замовлено",
    legRetiring: "План списання",
    legDelayed: "Зсув строку",
    nowCol: "ЗАРАЗ · 2026",
    nodateCol: "БЕЗ ДАТИ",
    ru: "РОСІЯ",
    ruMain: "8 атомних",
    ruExtra: "(+ 37 неатомних)",
    ruNote: "4 старі · 4 проєкту 22220",
    ruBadge: "Баланс 2027–2033: +3 / −3",
    chukotka: "Чукотка",
    chukotkaSub: "поч. 2027",
    leningrad: "Ленінград",
    leningradSub: "спуск 12.26",
    taymyr: "Таймир",
    taymyrSub: "з 1989",
    vaygach: "Вайгач",
    vaygachSub: "списання",
    yamal: "Ямал",
    yamalSub: "списання",
    lider: "Лідер",
    liderSub: "надпотужний",
    liderShift: "обіцяли 2027 → 2030",
    us: "США",
    usMain: "3 полярні",
    usExtra: "(Берегова охорона)",
    usNote: "Polar Star у строю з 1976",
    usBadge: "ICE Pact: +11 нових",
    of2: "1-й із 2",
    of4: "1-й із 4",
    davie: "Davie · 5 суден (2032–2034)",
    moreRauma: "+1 Rauma",
    moreBoll: "+3 Bollinger",
    cn: "КИТАЙ",
    cnMain: "3 полярні",
    cnBadge: "Будує 1-й атомний",
    cnNuclear: "1-й атомний",
    cnNuclearSub: "будується",
    footer:
      "Джерела: Росатом, Медиапалуба, gCaptain, Коммерсантъ, CNBC · PLITKA Analytics",
  },
  en: {
    title: "The Icebreaker Race: Fleets Today and Additions Through 2034",
    subtitle:
      "Russia’s new nuclear ships only replace retirements (+3 / −3); the US ordered 11, China is building its first nuclear ship",
    legActive: "In service",
    legBuilding: "Building / ordered",
    legRetiring: "Retiring",
    legDelayed: "Delayed target",
    nowCol: "NOW · 2026",
    nodateCol: "NO DATE",
    ru: "RUSSIA",
    ruMain: "8 nuclear",
    ruExtra: "(+ 37 non-nuclear)",
    ruNote: "4 legacy · 4 Project 22220",
    ruBadge: "2027–2033 net: +3 / −3",
    chukotka: "Chukotka",
    chukotkaSub: "early 2027",
    leningrad: "Leningrad",
    leningradSub: "launched 12/26",
    taymyr: "Taymyr",
    taymyrSub: "since 1989",
    vaygach: "Vaygach",
    vaygachSub: "retiring",
    yamal: "Yamal",
    yamalSub: "retiring",
    lider: "Lider",
    liderSub: "super-heavy",
    liderShift: "promised 2027 → 2030",
    us: "UNITED STATES",
    usMain: "3 polar",
    usExtra: "(Coast Guard)",
    usNote: "Polar Star in service since 1976",
    usBadge: "ICE Pact: +11 new",
    of2: "1st of 2",
    of4: "1st of 4",
    davie: "Davie · 5 ships (2032–2034)",
    moreRauma: "+1 Rauma",
    moreBoll: "+3 Bollinger",
    cn: "CHINA",
    cnMain: "3 polar",
    cnBadge: "Building 1st nuclear",
    cnNuclear: "1st nuclear",
    cnNuclearSub: "building",
    footer:
      "Sources: Rosatom, Mediapaluba, gCaptain, Kommersant, CNBC · PLITKA Analytics",
  },
};

/**
 * Профіль криголама (28×12): похилий криголамний ніс праворуч,
 * ступінчаста надбудова, труба/щогла, кормовий вертолітний майданчик.
 */
const SHIP_PATH =
  "M1.5 10.5 L0.8 7.4 H5.2 V5.2 H7.6 V3.6 H10.2 V1.2 H12.4 V3.6 H15.2 V5.4 H18.2 V7.4 H26.8 L24.2 10.5 Z";

function Ship({
  x,
  y,
  color,
  variant = "active",
}: {
  x: number;
  y: number;
  color: string;
  variant?: "active" | "building" | "retiring" | "promised";
}) {
  if (variant === "active") {
    return (
      <g transform={`translate(${x}, ${y})`}>
        <path d={SHIP_PATH} fill={color} />
      </g>
    );
  }
  if (variant === "building") {
    return (
      <g transform={`translate(${x}, ${y})`}>
        <path
          d={SHIP_PATH}
          fill="#fafaf7"
          stroke={color}
          strokeWidth={1.6}
          strokeLinejoin="round"
        />
      </g>
    );
  }
  if (variant === "promised") {
    return (
      <g transform={`translate(${x}, ${y})`}>
        <path
          d={SHIP_PATH}
          fill="none"
          stroke={color}
          strokeWidth={1.5}
          strokeDasharray="2.8 2"
          strokeLinejoin="round"
          opacity={0.75}
        />
      </g>
    );
  }
  return (
    <g transform={`translate(${x}, ${y})`}>
      <path d={SHIP_PATH} fill={color} fillOpacity={0.26} />
      <line
        x1={2}
        y1={12.2}
        x2={25.5}
        y2={0.6}
        stroke={color}
        strokeWidth={1.7}
        strokeLinecap="round"
      />
    </g>
  );
}

const YEARS = [2027, 2028, 2029, 2030, 2031, 2032, 2033, 2034];
const COL_X0 = 192;
const COL_W = 68;
const yearCenter = (yr: number) => COL_X0 + (yr - 2027) * COL_W + COL_W / 2;
const NODATE_X0 = COL_X0 + YEARS.length * COL_W; // 736
const NODATE_W = 100;
const NODATE_CX = NODATE_X0 + NODATE_W / 2; // 786
const RIGHT_EDGE = NODATE_X0 + NODATE_W; // 836

export default function ArcticIcebreakerFleets({
  lang = "uk",
}: {
  lang?: Lang;
}) {
  const t = T[lang];
  const RU = "#f24c06";
  const US = "#1680e2";
  const CN = "#6b6355";

  return (
    <svg
      viewBox="0 0 860 558"
      width="100%"
      role="img"
      aria-label={lang === "en" ? ARIA_EN : ARIA_UK}
      style={{
        display: "block",
        fontFamily: "var(--sans)",
        background: "#fafaf7",
        borderRadius: "10px",
        border: "1px solid #e2ddd5",
      }}
    >
      {/* ==================== HEADER ==================== */}
      <rect x={24} y={20} width={44} height={4} rx={2} fill={RU} />
      <text
        x={24}
        y={50}
        style={{
          fontFamily: "var(--display)",
          fontSize: "21.5px",
          fontWeight: 700,
          fill: "#1f1f1f",
        }}
      >
        {t.title}
      </text>
      <text
        x={24}
        y={71}
        style={{
          fontSize: "12.5px",
          fill: "#585858",
        }}
      >
        {t.subtitle}
      </text>

      {/* ==================== LEGEND BAR ==================== */}
      <rect x={24} y={85} width={812} height={30} rx={6} fill="#f2efe9" />
      <g style={{ fontSize: "11.5px", fill: "#3a3a3a", fontWeight: 500 }}>
        <Ship x={36} y={94} color="#2a2a2a" variant="active" />
        <text x={71} y={104}>
          {t.legActive}
        </text>

        <Ship x={170} y={94} color="#2a2a2a" variant="building" />
        <text x={205} y={104}>
          {t.legBuilding}
        </text>

        <Ship x={392} y={94} color="#2a2a2a" variant="retiring" />
        <text x={427} y={104}>
          {t.legRetiring}
        </text>

        <Ship x={572} y={94} color="#2a2a2a" variant="promised" />
        <line
          x1={605}
          y1={100}
          x2={623}
          y2={100}
          stroke="#2a2a2a"
          strokeWidth={1.4}
        />
        <polygon points="627,100 621,97 621,103" fill="#2a2a2a" />
        <text x={634} y={104}>
          {t.legDelayed}
        </text>
      </g>

      {/* ==================== TIMELINE GRID ==================== */}
      {/* Subtle tint on No Date column */}
      <rect
        x={NODATE_X0}
        y={127}
        width={NODATE_W}
        height={399}
        fill="#f3f0ea"
        fillOpacity={0.65}
      />

      {/* Year headers */}
      <g style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "0.06em" }}>
        <text x={24} y={143} fill="#2a2a2a">
          {t.nowCol}
        </text>
        {YEARS.map((yr) => (
          <text
            key={yr}
            x={yearCenter(yr)}
            y={143}
            textAnchor="middle"
            fill="#585858"
            style={{ fontVariantNumeric: "tabular-nums" }}
          >
            {yr}
          </text>
        ))}
        <text x={NODATE_CX} y={143} textAnchor="middle" fill="#6b6355">
          {t.nodateCol}
        </text>
      </g>

      {/* Grid lines */}
      <line x1={24} y1={151} x2={RIGHT_EDGE} y2={151} stroke="#d5cfc6" strokeWidth={1.2} />
      <line
        x1={COL_X0}
        y1={129}
        x2={COL_X0}
        y2={526}
        stroke="#ccc5ba"
        strokeWidth={1.2}
      />
      {YEARS.slice(1).map((yr, idx) => (
        <line
          key={yr}
          x1={COL_X0 + (idx + 1) * COL_W}
          y1={151}
          x2={COL_X0 + (idx + 1) * COL_W}
          y2={526}
          stroke="#e8e3db"
          strokeWidth={1}
        />
      ))}
      <line
        x1={NODATE_X0}
        y1={129}
        x2={NODATE_X0}
        y2={526}
        stroke="#d5cfc6"
        strokeWidth={1}
        strokeDasharray="3 3"
      />

      {/* Row separators */}
      <line x1={24} y1={324} x2={RIGHT_EDGE} y2={324} stroke="#dfd9d0" strokeWidth={1.2} />
      <line x1={24} y1={434} x2={RIGHT_EDGE} y2={434} stroke="#dfd9d0" strokeWidth={1.2} />
      <line x1={24} y1={526} x2={RIGHT_EDGE} y2={526} stroke="#e2ddd5" strokeWidth={1} />

      {/* ==================== ROW 1: RUSSIA ==================== */}
      <g>
        <rect x={24} y={163} width={4} height={15} rx={2} fill={RU} />
        <text
          x={34}
          y={175}
          style={{
            fontSize: "13px",
            fontWeight: 800,
            letterSpacing: "0.06em",
            fill: RU,
          }}
        >
          {t.ru}
        </text>
        <text
          x={lang === "uk" ? 94 : 100}
          y={175}
          style={{ fontSize: "13px", fontWeight: 700, fill: "#2a2a2a" }}
        >
          {t.ruMain}
        </text>
        <text
          x={lang === "uk" ? 172 : 172}
          y={175}
          style={{ fontSize: "12px", fill: "#6b655b" }}
        >
          {t.ruExtra}
        </text>

        {/* Summary pill right */}
        <rect
          x={646}
          y={160}
          width={184}
          height={21}
          rx={10.5}
          fill="#fcece5"
          stroke="#f5c6b3"
          strokeWidth={1}
        />
        <text
          x={738}
          y={174}
          textAnchor="middle"
          style={{ fontSize: "11px", fontWeight: 700, fill: "#b83600" }}
        >
          {t.ruBadge}
        </text>
      </g>

      {/* Russia NOW: 8 nuclear icebreakers (2×4) */}
      <g>
        {[0, 1, 2, 3].map((i) => (
          <Ship key={`ru1-${i}`} x={28 + i * 36} y={195} color={RU} variant="active" />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <Ship key={`ru2-${i}`} x={28 + i * 36} y={215} color={RU} variant="active" />
        ))}
        <text x={28} y={243} style={{ fontSize: "11px", fill: "#6b655b" }}>
          {t.ruNote}
        </text>
      </g>

      {/* Russia upper track */}
      <g textAnchor="middle">
        {/* Chukotka 2027 */}
        <Ship x={yearCenter(2027) - 14} y={195} color={RU} variant="building" />
        <text
          x={yearCenter(2027)}
          y={223}
          style={{ fontSize: "11.5px", fontWeight: 600, fill: "#2a2a2a" }}
        >
          {t.chukotka}
        </text>
        <text x={yearCenter(2027)} y={236} style={{ fontSize: "10px", fill: "#7a7368" }}>
          {t.chukotkaSub}
        </text>

        {/* Leningrad 2028 */}
        <Ship x={yearCenter(2028) - 14} y={195} color={RU} variant="building" />
        <text
          x={yearCenter(2028)}
          y={223}
          style={{ fontSize: "11.5px", fontWeight: 600, fill: "#2a2a2a" }}
        >
          {t.leningrad}
        </text>
        <text x={yearCenter(2028)} y={236} style={{ fontSize: "10px", fill: "#7a7368" }}>
          {t.leningradSub}
        </text>

        {/* Taymyr 2030 */}
        <Ship x={yearCenter(2030) - 14} y={195} color={RU} variant="retiring" />
        <text
          x={yearCenter(2030)}
          y={223}
          style={{ fontSize: "11.5px", fontWeight: 500, fill: "#6b655b" }}
        >
          {t.taymyr}
        </text>
        <text x={yearCenter(2030)} y={236} style={{ fontSize: "10px", fill: "#8c857a" }}>
          {t.taymyrSub}
        </text>

        {/* Vaygach 2031 */}
        <Ship x={yearCenter(2031) - 14} y={195} color={RU} variant="retiring" />
        <text
          x={yearCenter(2031)}
          y={223}
          style={{ fontSize: "11.5px", fontWeight: 500, fill: "#6b655b" }}
        >
          {t.vaygach}
        </text>
        <text x={yearCenter(2031)} y={236} style={{ fontSize: "10px", fill: "#8c857a" }}>
          {t.vaygachSub}
        </text>

        {/* Yamal 2033 */}
        <Ship x={yearCenter(2033) - 14} y={195} color={RU} variant="retiring" />
        <text
          x={yearCenter(2033)}
          y={223}
          style={{ fontSize: "11.5px", fontWeight: 500, fill: "#6b655b" }}
        >
          {t.yamal}
        </text>
        <text x={yearCenter(2033)} y={236} style={{ fontSize: "10px", fill: "#8c857a" }}>
          {t.yamalSub}
        </text>
      </g>

      {/* Russia lower track: Lider delayed 2027 -> 2030 */}
      <g>
        <Ship x={yearCenter(2027) - 14} y={270} color={RU} variant="promised" />
        <line
          x1={yearCenter(2027) + 20}
          y1={277}
          x2={yearCenter(2030) - 23}
          y2={277}
          stroke={RU}
          strokeWidth={1.7}
        />
        <polygon
          points={`${yearCenter(2030) - 17},277 ${yearCenter(2030) - 25},272.5 ${yearCenter(2030) - 25},281.5`}
          fill={RU}
        />
        {/* Clean pill label on delay arrow */}
        <rect
          x={(yearCenter(2027) + yearCenter(2030)) / 2 - 70}
          y={255}
          width={140}
          height={17}
          rx={8.5}
          fill="#fafaf7"
          stroke="#f3c5b2"
          strokeWidth={1}
        />
        <text
          x={(yearCenter(2027) + yearCenter(2030)) / 2}
          y={267}
          textAnchor="middle"
          style={{ fontSize: "10px", fontWeight: 600, fill: "#b83600" }}
        >
          {t.liderShift}
        </text>

        <Ship x={yearCenter(2030) - 14} y={270} color={RU} variant="building" />
        <text
          x={yearCenter(2030)}
          y={298}
          textAnchor="middle"
          style={{ fontSize: "12px", fontWeight: 700, fill: "#1f1f1f" }}
        >
          {t.lider}
        </text>
        <text
          x={yearCenter(2030)}
          y={311}
          textAnchor="middle"
          style={{ fontSize: "10px", fill: "#7a7368" }}
        >
          {t.liderSub}
        </text>
      </g>

      {/* ==================== ROW 2: UNITED STATES ==================== */}
      <g>
        <rect x={24} y={336} width={4} height={15} rx={2} fill={US} />
        <text
          x={34}
          y={348}
          style={{
            fontSize: "13px",
            fontWeight: 800,
            letterSpacing: "0.06em",
            fill: US,
          }}
        >
          {t.us}
        </text>
        <text
          x={lang === "uk" ? 80 : 168}
          y={348}
          style={{ fontSize: "13px", fontWeight: 700, fill: "#2a2a2a" }}
        >
          {t.usMain}
        </text>
        <text
          x={lang === "uk" ? 156 : 224}
          y={348}
          style={{ fontSize: "12px", fill: "#6b655b" }}
        >
          {t.usExtra}
        </text>

        {/* Summary pill right */}
        <rect
          x={674}
          y={333}
          width={156}
          height={21}
          rx={10.5}
          fill="#e6f1fc"
          stroke="#b8d7f5"
          strokeWidth={1}
        />
        <text
          x={752}
          y={347}
          textAnchor="middle"
          style={{ fontSize: "11px", fontWeight: 700, fill: "#0f5ea8" }}
        >
          {t.usBadge}
        </text>
      </g>

      {/* US NOW: 3 polar icebreakers */}
      <g>
        {[0, 1, 2].map((i) => (
          <Ship key={`us-${i}`} x={28 + i * 36} y={370} color={US} variant="active" />
        ))}
        <text x={28} y={400} style={{ fontSize: "11px", fill: "#6b655b" }}>
          {t.usNote}
        </text>
      </g>

      {/* US timeline: 2028 Rauma, 2029 Bollinger, 2032-2034 Davie (5), No Date (4) */}
      <g textAnchor="middle">
        <Ship x={yearCenter(2028) - 14} y={370} color={US} variant="building" />
        <text
          x={yearCenter(2028)}
          y={398}
          style={{ fontSize: "11.5px", fontWeight: 600, fill: "#2a2a2a" }}
        >
          Rauma
        </text>
        <text x={yearCenter(2028)} y={412} style={{ fontSize: "10px", fill: "#7a7368" }}>
          {t.of2}
        </text>

        <Ship x={yearCenter(2029) - 14} y={370} color={US} variant="building" />
        <text
          x={yearCenter(2029)}
          y={398}
          style={{ fontSize: "11.5px", fontWeight: 600, fill: "#2a2a2a" }}
        >
          Bollinger
        </text>
        <text x={yearCenter(2029)} y={412} style={{ fontSize: "10px", fill: "#7a7368" }}>
          {t.of4}
        </text>

        {/* Davie 5 ships 2032–2034 */}
        <rect
          x={COL_X0 + 5 * COL_W + 6}
          y={362}
          width={3 * COL_W - 12}
          height={28}
          rx={6}
          fill="#edf5fd"
          stroke="#bddaf6"
          strokeWidth={1}
        />
        {[0, 1, 2, 3, 4].map((i) => (
          <Ship
            key={`davie-${i}`}
            x={COL_X0 + 5 * COL_W + 17 + i * 35}
            y={370}
            color={US}
            variant="building"
          />
        ))}
        <text
          x={yearCenter(2033)}
          y={406}
          style={{ fontSize: "11.5px", fontWeight: 600, fill: "#0f5ea8" }}
        >
          {t.davie}
        </text>

        {/* No date: 1 Rauma + 3 Bollinger (2×2) */}
        <Ship x={NODATE_CX - 32} y={362} color={US} variant="building" />
        <Ship x={NODATE_CX + 4} y={362} color={US} variant="building" />
        <Ship x={NODATE_CX - 32} y={379} color={US} variant="building" />
        <Ship x={NODATE_CX + 4} y={379} color={US} variant="building" />
        <text x={NODATE_CX} y={406} style={{ fontSize: "10.5px", fill: "#585858" }}>
          {t.moreRauma}
        </text>
        <text x={NODATE_CX} y={419} style={{ fontSize: "10.5px", fill: "#585858" }}>
          {t.moreBoll}
        </text>
      </g>

      {/* ==================== ROW 3: CHINA ==================== */}
      <g>
        <rect x={24} y={446} width={4} height={15} rx={2} fill={CN} />
        <text
          x={34}
          y={458}
          style={{
            fontSize: "13px",
            fontWeight: 800,
            letterSpacing: "0.06em",
            fill: CN,
          }}
        >
          {t.cn}
        </text>
        <text
          x={lang === "uk" ? 96 : 94}
          y={458}
          style={{ fontSize: "13px", fontWeight: 700, fill: "#2a2a2a" }}
        >
          {t.cnMain}
        </text>

        {/* Summary pill right */}
        <rect
          x={674}
          y={443}
          width={156}
          height={21}
          rx={10.5}
          fill="#eeeae2"
          stroke="#d6cfc3"
          strokeWidth={1}
        />
        <text
          x={752}
          y={457}
          textAnchor="middle"
          style={{ fontSize: "11px", fontWeight: 700, fill: "#4a4439" }}
        >
          {t.cnBadge}
        </text>
      </g>

      {/* China NOW: 3 polar */}
      <g>
        {[0, 1, 2].map((i) => (
          <Ship key={`cn-${i}`} x={28 + i * 36} y={482} color={CN} variant="active" />
        ))}
      </g>

      {/* China No Date: 1 nuclear building */}
      <g textAnchor="middle">
        <Ship x={NODATE_CX - 14} y={476} color={CN} variant="building" />
        <text
          x={NODATE_CX}
          y={503}
          style={{ fontSize: "11.5px", fontWeight: 600, fill: "#2a2a2a" }}
        >
          {t.cnNuclear}
        </text>
        <text x={NODATE_CX} y={516} style={{ fontSize: "10px", fill: "#7a7368" }}>
          {t.cnNuclearSub}
        </text>
      </g>

      {/* ==================== FOOTER ==================== */}
      <text x={24} y={544} style={{ fontSize: "10.5px", fill: "#898270" }}>
        {t.footer}
      </text>
    </svg>
  );
}
