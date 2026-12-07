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

const norm = (s: string) => s.toLowerCase().replace(/[\s\-_/.]+/g, " ").trim();

/** Alias names that belong to a make, so "宝马" finds BMW in the haystack. */
const aliasTermsFor = (make: string) =>
  Object.keys(ZH_ALIASES)
    .filter((k) => ZH_ALIASES[k] === make)
    .join(" ");

export default function SizeChartGrid({ models, makes, lang, labels }: Props) {
  const [query, setQuery] = useState("");

  const indexed = useMemo(
    () =>
      models.map((m) => ({
        ...m,
        hay: norm(m.make + " " + m.model + " " + m.slug + " " + aliasTermsFor(m.make)),
      })),
    [models]
  );

  const tokens = useMemo(
    () => norm(query).split(" ").filter(Boolean),
    [query]
  );

  const filtered = useMemo(() => {
    if (!tokens.length) return indexed;
    return indexed.filter((m) => tokens.every((tk) => m.hay.includes(tk)));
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
