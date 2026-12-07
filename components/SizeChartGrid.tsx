"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

/**
 * Client-side filter for the wiper blade size index.
 *
 * The full make/model list is still rendered on the server (this is a client
 * component, so Next.js pre-renders it too): every one of the 278 model links
 * stays in the initial HTML for crawlers. Filtering only hides rows in the
 * browser after hydration, so no internal link is lost to the search box.
 */

export type SizeChartModel = {
  make: string;
  model: string;
  slug: string;
  yearFrom: number;
  yearTo: number;
  count: number;
};

export type SizeChartLabels = {
  searchPlaceholder: string;
  shownCount: string;
  noResults: string;
  clear: string;
  allMakes: string;
};

type Props = {
  models: SizeChartModel[];
  makes: string[];
  lang: string;
  labels: SizeChartLabels;
};

/** Chinese buyers type the brand in Chinese; map those to the catalogue names. */
const ZH_ALIASES: Record<string, string> = {
  "宝马": "BMW",
  "奔驰": "Mercedes-Benz",
  "梅赛德斯": "Mercedes-Benz",
  "大众": "Volkswagen",
  "奥迪": "Audi",
  "丰田": "Toyota",
  "本田": "Honda",
  "日产": "Nissan",
  "福特": "Ford",
  "雪佛兰": "Chevrolet",
  "别克": "Buick",
  "凯迪拉克": "Cadillac",
  "吉普": "Jeep",
  "保时捷": "Porsche",
  "法拉利": "Ferrari",
  "斯巴鲁": "Subaru",
  "马自达": "Mazda",
  "雷克萨斯": "Lexus",
  "沃尔沃": "Volvo",
  "现代": "Hyundai",
  "起亚": "Kia",
  "三菱": "Mitsubishi",
  "铃木": "Suzuki",
  "捷豹": "Jaguar",
  "林肯": "Lincoln",
  "标致": "Peugeot",
  "菲亚特": "Fiat",
  "克莱斯勒": "Chrysler",
  "道奇": "Dodge",
  "讴歌": "Acura",
  "英菲尼迪": "INFINITI",
  "阿尔法罗密欧": "Alfa Romeo",
  "五十铃": "Isuzu",
  "日野": "Hino",
  "扶桑": "Mitsubishi Fuso",
  "万国": "International",
  "纳威司达": "International Navistar",
  "肯沃斯": "Kenworth",
  "彼得比尔特": "Peterbilt",
  "马克": "Mack",
  "福莱纳": "Freightliner",
  "西星": "Western Star",
  "斯特林": "Sterling Truck",
  "奥兹莫比尔": "Oldsmobile",
  "水星": "Mercury",
  "普利茅斯": "Plymouth",
  "庞蒂亚克": "Pontiac",
  "蓝鸟": "Blue Bird",
  "福莱特伍德": "Fleetwood",
  "日产柴": "UD",
  "吉姆西": "GMC",
};

/**
 * Chinese names buyers actually use for individual models. Keyed by the model
 * name as it appears in the catalogue, so a Chinese query lands on the model
 * page instead of falling through to "no results".
 */
const ZH_MODEL_ALIASES: Record<string, string> = {
  Camry: "凯美瑞",
  "GR Corolla": "卡罗拉 花冠",
  RAV4: "荣放 RAV4",
  Sequoia: "红杉",
  Accord: "雅阁",
  Civic: "思域",
  Odyssey: "奥德赛",
  Pilot: "飞行员",
  Forester: "森林人",
  Outback: "傲虎",
  Crosstrek: "旭豹",
  Impreza: "翼豹",
  Ascent: "攀登者",
  Wrangler: "牧马人",
  "Grand Cherokee": "大切诺基",
  Compass: "指南者",
  Renegade: "自由侠",
  Wagoneer: "瓦格纳",
  Cayenne: "卡宴",
  Macan: "迈凯",
  Panamera: "帕拉梅拉",
  Taycan: "泰坎",
  Sportage: "狮跑",
  Sorento: "索兰托",
  Carnival: "嘉华",
  Seltos: "赛图斯",
  Niro: "极睿",
  Soul: "秀尔",
  Telluride: "特柳赖德",
  Palisade: "帕里斯帝",
  Kona: "昂希诺",
  Veracruz: "维拉克斯",
  Atlas: "途昂",
  Teramont: "途昂",
  Taos: "探歌",
  Arteon: "阿腾",
  Escape: "翼虎",
  Expedition: "征服者",
  Tahoe: "太浩",
  Suburban: "萨博班",
  Escalade: "凯雷德",
  Enclave: "昂科雷",
  Encore: "昂科拉",
  Navigator: "领航员",
  Aviator: "飞行家",
  Corsair: "冒险家",
  Nautilus: "航海家",
  Outlander: "欧蓝德",
  "Eclipse Cross": "奕歌",
  Mirage: "劲炫",
  "Outlander Sport": "劲炫",
  RVR: "劲炫",
  Ariya: "艾睿雅",
  Leaf: "聆风",
  Pathfinder: "探路者",
  Armada: "无敌舰队",
  "3": "马自达3 昂克赛拉",
  "A4 Quattro": "A4L",
  "A6 Quattro": "A6L",
  "Q5": "Q5L",
  "Q3": "Q3",
  "Atlas Cross Sport": "途昂X",
  "Cross Sport": "途昂X",
  "CR-V": "思威",
  "F-150": "猛禽",
  "Mustang Mach-E": "电马",
  "Transit Custom": "全顺",
  "Bolt EUV": "博尔特",
  "Bolt EV": "博尔特",
  EcoSport: "翼搏",
  Rogue: "奇骏",
  Terrain: "特雷恩",
  Acadia: "阿卡迪亚",
  Yukon: "育空",
  "Yukon XL": "育空",
  Giulia: "朱丽叶",
  Giulietta: "朱丽叶",
  Stelvio: "斯坦维",
  Tonale: "托纳利",
  "500X": "菲亚特500",
  "500L": "菲亚特500",
  "500E": "菲亚特500",
  "Q5 Sportback": "Q5L",
  "SQ5 Sportback": "SQ5",
  "Grand Wagoneer": "大瓦格纳",
  "Grand Wagoneer L": "大瓦格纳",
  "Wagoneer L": "瓦格纳",
};

const norm = (s: string) => s.toLowerCase().replace(/[\s\-_/.]+/g, " ").trim();

/** Alias names that belong to a make, so "宝马" finds BMW in the haystack. */
const aliasTermsFor = (make: string) =>
  Object.keys(ZH_ALIASES)
    .filter((k) => ZH_ALIASES[k] === make)
    .join(" ");

/** Alias terms for one model, so "凯美瑞" finds Camry. */
const modelAliasFor = (model: string) => ZH_MODEL_ALIASES[model] || "";

const CJK = /[\u3400-\u9fff]/;

/**
 * Chinese shoppers rarely put a space between brand and model ("宝马X5",
 * "丰田凯美瑞"), so a single token can hold both. Try the token whole first,
 * then split it at every position and accept when both halves are present.
 * Both halves must be at least two characters, otherwise a stray digit in a
 * model code ("宝马5" vs "X5") would match things it should not.
 */
const matchesToken = (hay: string, tk: string) => {
  if (hay.includes(tk)) return true;
  if (!CJK.test(tk) || tk.length < 4) return false;
  for (let i = 2; i <= tk.length - 2; i++) {
    const head = tk.slice(0, i);
    const tail = tk.slice(i);
    if (hay.includes(head) && hay.includes(tail)) return true;
  }
  return false;
};

export default function SizeChartGrid({ models, makes, lang, labels }: Props) {
  const [query, setQuery] = useState("");

  const indexed = useMemo(
    () =>
      models.map((m) => ({
        ...m,
        hay: norm(
          m.make +
            " " +
            m.model +
            " " +
            m.slug +
            " " +
            aliasTermsFor(m.make) +
            " " +
            modelAliasFor(m.model)
        ),
      })),
    [models]
  );

  const tokens = useMemo(
    () => norm(query).split(" ").filter(Boolean),
    [query]
  );

  const filtered = useMemo(() => {
    if (!tokens.length) return indexed;
    return indexed.filter((m) => tokens.every((tk) => matchesToken(m.hay, tk)));
  }, [indexed, tokens]);

  /** Keep the original make order; drop makes with no remaining model. */
  const groups = useMemo(() => {
    const byMake = new Map<string, SizeChartModel[]>();
    for (const m of filtered) {
      const arr = byMake.get(m.make) || [];
      arr.push(m);
      byMake.set(m.make, arr);
    }
    return makes
      .filter((mk) => byMake.has(mk))
      .map((mk) => ({ make: mk, list: byMake.get(mk) as SizeChartModel[] }));
  }, [filtered, makes]);

  return (
    <>
      {/* The sticky bar is only sticky on wide screens: the site header wraps to
          two rows on mobile, so a sticky offset would tuck this bar behind it. */}
      <style>{`
        .size-search-bar { position: sticky; top: 72px; z-index: 20; }
        /* Chrome/Safari draw their own clear button inside type=search; we ship
           our own, so hide the native one or two X's overlap. */
        .size-search-input::-webkit-search-cancel-button,
        .size-search-input::-webkit-search-decoration {
          -webkit-appearance: none;
          appearance: none;
          display: none;
        }
        @media (max-width: 900px) { .size-search-bar { position: static; } }
        @media (max-width: 640px) { .size-search-count { flex: 1 0 100%; } }
      `}</style>
      <div
        className="size-search-bar"
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 14,
          marginBottom: 28,
          background: "rgba(255,255,255,0.94)",
          backdropFilter: "blur(8px)",
          border: "1px solid #e2e8f0",
          borderRadius: 12,
          padding: "12px 14px",
        }}
      >
        <div style={{ position: "relative", flex: "1 1 260px", minWidth: 220 }}>
          <svg
            aria-hidden="true"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#94a3b8"
            strokeWidth="2"
            strokeLinecap="round"
            style={{
              position: "absolute",
              left: 11,
              top: "50%",
              transform: "translateY(-50%)",
              pointerEvents: "none",
            }}
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            type="search"
            className="size-search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={labels.searchPlaceholder}
            aria-label={labels.searchPlaceholder}
            style={{
              width: "100%",
              boxSizing: "border-box",
              padding: "11px 34px 11px 34px",
              fontSize: 15,
              border: "1px solid #cbd5e1",
              borderRadius: 9,
              outline: "none",
              color: "#0f172a",
              background: "#fff",
            }}
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label={labels.clear}
              style={{
                position: "absolute",
                right: 8,
                top: "50%",
                transform: "translateY(-50%)",
                border: "none",
                background: "#e2e8f0",
                color: "#475569",
                width: 20,
                height: 20,
                borderRadius: "50%",
                cursor: "pointer",
                fontSize: 12,
                lineHeight: 1,
                padding: 0,
              }}
            >
              ×
            </button>
          )}
        </div>
        <span
          className="size-search-count"
          aria-live="polite"
          style={{ fontSize: 13, color: "#64748b", fontWeight: 600 }}
        >
          {labels.shownCount
            .replace("{n}", String(filtered.length))
            .replace("{total}", String(models.length))}
        </span>
      </div>

      {groups.length === 0 ? (
        <div
          style={{
            border: "1px dashed #cbd5e1",
            borderRadius: 12,
            padding: "36px 20px",
            textAlign: "center",
            color: "#64748b",
            fontSize: 15,
          }}
        >
          {labels.noResults}
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: 28,
          }}
        >
          {groups.map(({ make, list }) => (
            <div key={make}>
              <h2
                style={{
                  fontSize: 17,
                  fontWeight: 800,
                  color: "#0f172a",
                  margin: "0 0 12px",
                  paddingBottom: 8,
                  borderBottom: "2px solid #e2e8f0",
                }}
              >
                {make}
                <span style={{ fontSize: 12, fontWeight: 600, color: "#94a3b8", marginLeft: 8 }}>
                  {list.length}
                </span>
              </h2>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {list.map((m) => (
                  <li key={m.slug} style={{ marginBottom: 7 }}>
                    <Link
                      href={"/" + lang + "/wiper-blade-size/" + m.slug}
                      style={{ color: "#0369a1", textDecoration: "none", fontSize: 14 }}
                    >
                      {m.model}
                      <span style={{ color: "#94a3b8", fontSize: 12 }}>
                        {" "}
                        ({m.yearFrom}
                        {m.yearTo !== m.yearFrom ? "–" + m.yearTo : ""})
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
