"use client";

import Link from "next/link";
import Image from "next/image";
import type { ProductListItem } from "../app/data/productList";

/**
 * Sidebar "Hot Products" strip, shared by the All Wipers listing and every category
 * page so the empty space under the series filter is filled consistently.
 *
 * The items are resolved on the server (hotProductItems) and passed in: category
 * pages only serialise their own products, so resolving ids against the page's own
 * list would come back empty on every category.
 */
export default function HotProducts({
  items,
  title,
  localePrefix,
}: {
  items: ProductListItem[];
  title: string;
  /** e.g. "/en" — the link prefix for a locale. */
  localePrefix: string;
}) {
  if (items.length === 0) return null;

  return (
    <div className="pl-hot">
      <h3 className="pl-hot-title">{title}</h3>
      <ul className="pl-hot-list">
        {items.map((item) => {
          /*
           * Surface the model number: three of the six featured products do not have
           * their SKU in the name at all. Most records carry it as the first spec
           * ("Product Model: BW-802-Blue"); the hand-written ones list features in
           * specs and put the model at the start of the name instead. Prefer specs,
           * fall back to the name so every row shows something.
           */
          const fromSpecs = (item.specs || [])
            .map((s) => s.match(/Product Model:\s*(.+)$/i))
            .find(Boolean)?.[1];
          const fromName = item.name.match(/^\s*(BW-?[0-9A-Za-z-]+)/)?.[1];
          const model = fromSpecs || fromName;

          return (
            <li key={item.id} className="pl-hot-item">
              <Link href={`${localePrefix}/products/${item.id}`} className="pl-hot-link">
                <span className="pl-hot-thumb">
                  <Image src={item.image} alt={item.name} fill sizes="64px" style={{ objectFit: "contain" }} />
                </span>
                <span className="pl-hot-text">
                  <span className="pl-hot-name">{item.name}</span>
                  <span className="pl-hot-meta">
                    {model ? <span className="pl-hot-model">{model}</span> : null}
                    <span className="pl-hot-cat">{item.category}</span>
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
