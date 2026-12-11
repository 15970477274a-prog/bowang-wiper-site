"use client";

import Image from "next/image";
import Link from "next/link";
import { packagingOptions, packagingNote, packagingTableHead } from "../app/data/packagingOptions";
import type { PackagingLocale } from "../app/data/packagingOptions";

interface PackagingProps {
  title: string;
  desc: string;
  locale: string;
  moreLabel: string;
  moreHref: string;
}

const LOCALES: PackagingLocale[] = ["en", "es", "ru", "fr", "de", "zh"];

function pick(map: Record<PackagingLocale, string>, locale: string): string {
  const key = (LOCALES as string[]).includes(locale) ? (locale as PackagingLocale) : "en";
  return map[key] || map.en;
}

/**
 * Home-page packaging section.
 *
 * Layout: a five-across grid, so the ten packaging options sit in two rows and
 * the section stays short. Each tile is portrait — square image on top, then
 * name, specification badge and a one-sentence description underneath.
 *
 * The previous "image-left / text-right" cards stacked into five tall rows and
 * pushed the rest of the page too far down, which is why this is five columns.
 *
 * Names and descriptions live in app/data/packagingOptions.ts and are localised
 * into the six site locales; other locales fall back to English.
 *
 * The tiles are not links, so they render no pointer cursor and no hover lift.
 */
export default function PackagingSection({ title, desc, locale, moreLabel, moreHref }: PackagingProps) {
  const note = pick(packagingNote, locale);
  const head = packagingTableHead[(LOCALES as string[]).includes(locale) ? (locale as PackagingLocale) : "en"];

  return (
    <section className="pack-sec">
      <div className="pack-wrap">
        <div className="pack-head">
          <h2 className="pack-title">{title}</h2>
          <div className="pack-rule" />
          <p className="pack-desc">{desc}</p>
        </div>

        <div className="packing-scroll" style={{ maxWidth: "1100px" }}>
          <table className="packing-table pack-table">
            <thead>
              <tr>
                <th scope="col">{head.no}</th>
                <th scope="col">{head.name}</th>
                <th scope="col">{head.spec}</th>
                <th scope="col">{head.desc}</th>
              </tr>
            </thead>
            <tbody>
              {packagingOptions.map((item, i) => {
                const name = pick(item.name, locale);
                const text = pick(item.desc, locale);
                return (
                  <tr key={item.id} className={i >= 3 ? "pack-row-extra" : undefined}>
                    <td className="pack-no">{String(i + 1).padStart(2, "0")}</td>
                    <td>
                      <span className="pack-cell">
                        <Image
                          src={item.img}
                          alt={name}
                          width={64}
                          height={64}
                          sizes="56px"
                          className="pack-thumb"
                        />
                        <span className="pack-label">{name}</span>
                      </span>
                    </td>
                    <td className="pack-spec-cell">{item.spec}</td>
                    <td>{text}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <p className="pack-more">
          <Link href={moreHref}>{moreLabel} →</Link>
        </p>

        <p className="pack-note">{note}</p>
      </div>

      <style>{`
        .pack-sec {
          padding: 90px 20px;
          background: #ffffff;
        }
        .pack-wrap {
          max-width: 1440px;
          margin: 0 auto;
        }
        .pack-head {
          text-align: center;
          margin-bottom: 40px;
        }
        .pack-title {
          font-size: 36px;
          font-weight: 800;
          color: #0f172a;
          margin: 0 0 12px;
        }
        .pack-rule {
          height: 4px;
          width: 60px;
          background: #0284c7;
          margin: 15px auto;
        }
        .pack-desc {
          color: #64748b;
          font-size: 16px;
          max-width: 700px;
          margin: 0 auto;
          line-height: 1.7;
        }
        /* Twelve options as a table: a procurement buyer reads this as a list of
           specifications, and an answer engine can lift a row. The thumbnail stays
           because the material is the thing being chosen — a bare name would make
           "PP hex box" and "PP frosted box" look interchangeable. */
        .pack-table { min-width: 720px; }
        .pack-no { color: #94a3b8; font-variant-numeric: tabular-nums; white-space: nowrap; }
        .pack-cell { display: inline-flex; align-items: center; gap: 10px; }
        .pack-thumb {
          width: 44px; height: 44px; flex: 0 0 auto;
          object-fit: contain; background: #ffffff;
          border: 1px solid #eef2f7; border-radius: 6px; padding: 2px;
        }
        .pack-label { font-weight: 700; color: #0f172a; }
        .pack-spec-cell { white-space: nowrap; color: #0369a1; font-weight: 600; }
        /* Nine of the ten packs are folded away on a phone (the table was the
           tallest block on the page); the full ten-row table stays on desktop and
           on /packing, which is where the link goes. */
        .pack-more { display: none; text-align: center; margin: 16px 0 0; }
        .pack-more a { color: var(--accent-strong); font-weight: 700; font-size: 14px; }
        @media (max-width: 768px) {
          .pack-row-extra { display: none; }
          .pack-more { display: block; }
        }
        .pack-note {
          max-width: 1100px;
          margin: 22px auto 0;
          padding: 16px 18px;
          border-left: 3px solid #0284c7;
          background: #f8fafc;
          border-radius: 0 8px 8px 0;
          font-size: 14px;
          line-height: 1.7;
          color: #475569;
        }
        @media (max-width: 900px) {
          .pack-sec { padding: 64px 16px; }
          .pack-title { font-size: 28px; }
          .pack-thumb { width: 38px; height: 38px; }
        }
`}</style>
    </section>
  );
}
