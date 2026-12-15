import Link from "next/link";
import { translations, Locale } from "../../translations";
import { busTruckRows, cartonRows } from "../../data/cartonReference";

export default async function PackingPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = translations[(lang as Locale)] || translations.en;
  const innerBoxLabel = (key: string) => (key === "ppGreen" ? t.packingBoxPpGreen : key);
  const l = (path: string) => "/" + lang + path;

  // BreadcrumbList: the only structural page that was missing it.
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": t.navHome, "item": "https://www.lelionautopart.com/" + lang },
      { "@type": "ListItem", "position": 2, "name": t.navPacking, "item": "https://www.lelionautopart.com/" + lang + "/packing" }
    ]
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <section className="banner-dark banner-photo-cta">
        <div className="container">
          {/* Visible breadcrumb. Inside the dark banner because the page opens on it;
              light colours keep the contrast readable there. */}
          <nav aria-label="Breadcrumb" style={{ fontSize: "13px", marginBottom: "14px", color: "#94a3b8" }}>
            <Link href={l("/")} style={{ color: "#e2e8f0", textDecoration: "underline" }}>{t.navHome}</Link>
            {" / "}
            <span aria-current="page">{t.navPacking}</span>
          </nav>
          <h1 className="banner-title">{t.packingPageTitle}</h1>
          <p className="banner-subtitle">{t.packingSubtitle}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="packing-scroll">
            <table className="packing-table">
              <thead>
                <tr>
                  <th>{t.packingColSize}</th>
                  <th>{t.packingColPcs}</th>
                  <th>{t.packingColCarton}</th>
                  <th>{t.packingColCbm}</th>
                  <th>{t.packingColInner}</th>
                </tr>
              </thead>
              <tbody>
                {cartonRows.map((row) => (
                  <tr key={row.size}>
                    <td>{row.size}&quot;</td>
                    <td>{row.pcsPerCarton}</td>
                    <td>{row.cartonCm}</td>
                    <td>{row.cbm.toFixed(5)}</td>
                    <td>{innerBoxLabel(row.innerBox)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="packing-note">{t.packingNote}</p>
          <p className="packing-note" style={{ marginTop: "10px" }}>{t.packingNoteShared1213}</p>
        </div>
      </section>

      {/* Bus / truck blades are outside the range above. They are linked here by
          product pages in the Bus Truck Wiper category, which used to send those
          buyers to a table whose largest size is 28 inches. */}
      <section className="section section-alt" id="above-28-inches" style={{ scrollMarginTop: "90px" }}>
        <div className="container">
          <h2 className="section-title">{t.packingBusTitle}</h2>
          <div className="packing-scroll">
            <table className="packing-table">
              <thead>
                <tr>
                  <th>{t.packingColSize}</th>
                  <th>{t.packingColPcs}</th>
                  <th>{t.packingColCarton}</th>
                  <th>{t.packingColCbm}</th>
                  <th>{t.packingColInner}</th>
                </tr>
              </thead>
              <tbody>
                {busTruckRows.map((row) => (
                  <tr key={row.size}>
                    <td>{row.size}&quot;</td>
                    <td>{row.pcsPerCarton}</td>
                    <td>{row.cartonCm}</td>
                    <td>{row.cbm.toFixed(6)}</td>
                    <td>&mdash;</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="packing-note">{t.packingBusNote}</p>
        </div>
      </section>

<nav aria-label="Related links" style={{ marginTop: "48px", paddingTop: "28px", borderTop: "1px solid #e2e8f0", display: "flex", flexWrap: "wrap", gap: "10px" }}>
          <Link href={l("/")} style={{ display: "inline-block", padding: "9px 18px", borderRadius: "8px", border: "1px solid #e2e8f0", backgroundColor: "#f8fafc", color: "#0284c7", fontSize: "14px", fontWeight: 600, textDecoration: "none" }}>{t.navHome}</Link>
          <Link href={l("/products")} style={{ display: "inline-block", padding: "9px 18px", borderRadius: "8px", border: "1px solid #e2e8f0", backgroundColor: "#f8fafc", color: "#0284c7", fontSize: "14px", fontWeight: 600, textDecoration: "none" }}>{t.navProducts}</Link>
          <Link href={l("/oem-odm")} style={{ display: "inline-block", padding: "9px 18px", borderRadius: "8px", border: "1px solid #e2e8f0", backgroundColor: "#f8fafc", color: "#0284c7", fontSize: "14px", fontWeight: 600, textDecoration: "none" }}>{t.navOemOdm}</Link>
        </nav>
    </main>
  );
}
