import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { sizesForModel, WIPER_MODELS } from "../../../data/wiperSizeData";
import { alternatesWithHreflang, defaultOgImages, DEFAULT_OG_IMAGE } from "../../../../lib/hreflang";

type Props = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return WIPER_MODELS.map((m) => ({ slug: m.slug }));
}

const COPY: Record<string, Record<string, string>> = {
  en: {
    title: "Wiper Blade Size Chart",
    home: "Home",
    sub: "Driver and passenger wiper blade lengths by vehicle make, model and year. Find the size, then match it to a blade.",
    metaTitle: "{m} wiper blade size ({y}) | Lelion",
    metaTitleShort: "{m} wiper blade size | Lelion",
    metaDesc: "{m} wiper blade sizes: driver {d} inch, passenger {p} inch{rear}. Full year table.",
    metaRear: ", rear {r} inch",
    h1: "Wiper Blade Size Chart by Vehicle",
    searchCue: "Choose your make, then find the model and year.",
    driver: "Driver side",
    passenger: "Passenger side",
    rear: "Rear",
    connector: "Arm connector",
    year: "Year",
    inches: "inches",
    notRecorded: "Not recorded",
    verified: "Cross-checked",
    unverified: "From catalogue",
    buyTitle: "Match this size to a LELION blade",
    buyNote: "These blades are available in the lengths above. Confirm the arm connector on your vehicle before ordering.",
    shopBlades: "Browse wiper blades",
    quote: "Request a wholesale quote",
    attr: "Size data: WiperIndex (wiperindex.com), CC BY 4.0.",
    disclaimer: "Lengths are a purchasing guide. Always confirm the arm connector and measure the old blade before ordering.",
    models: "models",
    allMakes: "All makes",
    backAll: "All makes and models",
    yearRange: "Year range",
    gapNote: "Years shown are those recorded in the catalogue. Where a model year is not listed, that generation normally carries the same lengths \u2014 confirm on the vehicle.",
    faqTitle: "Common questions",
    q1: "Are the driver and passenger blades the same length?",
    a1: "Usually not. Most vehicles take a longer blade on the driver side, so a matched pair is often the wrong purchase. This table lists both positions separately.",
    q2: "Does the right length guarantee it fits?",
    a2: "No. Length is only one part. The wiper arm ends in a connector — J-hook, push-button, pinch-tab, side-pin or bayonet — and the blade must match that too. Where the connector is recorded it is shown above; where it is not, check the arm on the vehicle.",
    q3: "Where does this data come from?",
    a3: "From the WiperIndex catalogue, published under CC BY 4.0. Rows marked cross-checked were compared against independent wiper catalogues (Rain-X blade finder, driverspecs, GarageDex, autopadre, HELLA).",
  },
  es: {
    title: "Tabla de medidas de escobillas",
    home: "Inicio",
    sub: "Longitudes de escobilla del conductor y del acompañante por marca, modelo y año. Encuentre la medida y elija la escobilla.",
    metaTitle: "{m}: medida de escobilla ({y}) | Lelion",
    metaTitleShort: "{m}: medida de escobilla | Lelion",
    metaDesc: "{m}: escobilla del conductor {d} pulgadas, del acompañante {p} pulgadas{rear}. Tabla completa por año.",
    metaRear: ", trasera {r} pulgadas",
    h1: "Tabla de medidas de escobillas por vehículo",
    searchCue: "Elija la marca y busque el modelo y el año.",
    driver: "Lado del conductor",
    passenger: "Lado del acompañante",
    rear: "Trasera",
    connector: "Conector del brazo",
    year: "Año",
    inches: "pulgadas",
    notRecorded: "Sin registro",
    verified: "Verificado",
    unverified: "De catálogo",
    buyTitle: "Elija una escobilla LELION de esta medida",
    buyNote: "Estas escobillas están disponibles en las longitudes indicadas. Confirme el conector del brazo antes de pedir.",
    shopBlades: "Ver escobillas",
    quote: "Solicitar cotización mayorista",
    attr: "Datos de medidas: WiperIndex (wiperindex.com), CC BY 4.0.",
    disclaimer: "Las longitudes son una guía de compra. Confirme siempre el conector del brazo y mida la escobilla usada antes de pedir.",
    models: "modelos",
    allMakes: "Todas las marcas",
    backAll: "Todas las marcas y modelos",
    yearRange: "Rango de años",
    gapNote: "Se muestran los años registrados en el catálogo. Si falta un año, esa generación suele llevar las mismas longitudes: confírmelo en el vehículo.",
    faqTitle: "Preguntas frecuentes",
    q1: "¿Las escobillas del conductor y del acompañante miden lo mismo?",
    a1: "Normalmente no. La mayoría de vehículos llevan una escobilla más larga en el lado del conductor, así que comprar un par igual suele ser un error. Esta tabla muestra ambas posiciones por separado.",
    q2: "¿La longitud correcta garantiza que encaje?",
    a2: "No. La longitud es solo una parte. El brazo termina en un conector — J-hook, push-button, pinch-tab, side-pin o bayonet — y la escobilla también debe coincidir con él. Si el conector está registrado se muestra arriba; si no, compruébelo en el vehículo.",
    q3: "¿De dónde vienen estos datos?",
    a3: "Del catálogo WiperIndex, publicado bajo CC BY 4.0. Las filas marcadas como verificadas se compararon con catálogos independientes (Rain-X, driverspecs, GarageDex, autopadre, HELLA).",
  },
  ru: {
    title: "Таблица размеров щёток стеклоочистителя",
    home: "Главная",
    sub: "Длины щёток со стороны водителя и пассажира по марке, модели и году. Найдите размер и подберите щётку.",
    metaTitle: "{m}: размер щётки стеклоочистителя ({y}) | Lelion",
    metaTitleShort: "{m}: размер щётки стеклоочистителя | Lelion",
    metaDesc: "{m}: щётка со стороны водителя {d} дюймов, со стороны пассажира {p} дюймов{rear}. Полная таблица по годам.",
    metaRear: ", задняя {r} дюймов",
    h1: "Таблица размеров щёток по автомобилю",
    searchCue: "Выберите марку, затем найдите модель и год.",
    driver: "Сторона водителя",
    passenger: "Сторона пассажира",
    rear: "Задняя",
    connector: "Разъём поводка",
    year: "Год",
    inches: "дюймов",
    notRecorded: "Нет данных",
    verified: "Проверено",
    unverified: "Из каталога",
    buyTitle: "Подберите щётку LELION этого размера",
    buyNote: "Эти щётки доступны в указанных длинах. Перед заказом проверьте разъём поводка на автомобиле.",
    shopBlades: "Смотреть щётки",
    quote: "Запросить оптовую цену",
    attr: "Данные размеров: WiperIndex (wiperindex.com), CC BY 4.0.",
    disclaimer: "Длины — это ориентир для покупки. Всегда проверяйте разъём поводка и измеряйте старую щётку перед заказом.",
    models: "моделей",
    allMakes: "Все марки",
    backAll: "Все марки и модели",
    yearRange: "Диапазон лет",
    gapNote: "Показаны годы, записанные в каталоге. Если год не указан, это поколение обычно имеет те же длины — проверьте на автомобиле.",
    faqTitle: "Частые вопросы",
    q1: "Щётки водителя и пассажира одинаковой длины?",
    a1: "Обычно нет. У большинства автомобилей щётка со стороны водителя длиннее, поэтому покупка одинаковой пары часто оказывается ошибкой. В таблице обе позиции указаны отдельно.",
    q2: "Правильная длина гарантирует установку?",
    a2: "Нет. Длина — только часть. Поводок заканчивается разъёмом — J-hook, push-button, pinch-tab, side-pin или bayonet — и щётка должна соответствовать и ему. Где разъём известен, он указан выше; где нет — проверьте на автомобиле.",
    q3: "Откуда эти данные?",
    a3: "Из каталога WiperIndex, опубликованного по лицензии CC BY 4.0. Строки с отметкой «проверено» сверены с независимыми каталогами (Rain-X, driverspecs, GarageDex, autopadre, HELLA).",
  },
  fr: {
    title: "Tableau des tailles de balais d'essuie-glace",
    home: "Accueil",
    sub: "Longueurs côté conducteur et côté passager par marque, modèle et année. Trouvez la taille, puis choisissez le balai.",
    metaTitle: "{m} : taille de balai essuie-glace ({y}) | Lelion",
    metaTitleShort: "{m} : taille de balai essuie-glace | Lelion",
    metaDesc: "{m} : balai côté conducteur {d} pouces, côté passager {p} pouces{rear}. Tableau complet par année.",
    metaRear: ", arrière {r} pouces",
    h1: "Tableau des tailles de balais par véhicule",
    searchCue: "Choisissez la marque, puis le modèle et l'année.",
    driver: "Côté conducteur",
    passenger: "Côté passager",
    rear: "Arrière",
    connector: "Connecteur du bras",
    year: "Année",
    inches: "pouces",
    notRecorded: "Non renseigné",
    verified: "Vérifié",
    unverified: "D'après catalogue",
    buyTitle: "Associez cette taille à un balai LELION",
    buyNote: "Ces balais existent dans les longueurs ci-dessus. Vérifiez le connecteur du bras sur votre véhicule avant de commander.",
    shopBlades: "Voir les balais",
    quote: "Demander un devis en gros",
    attr: "Données de tailles : WiperIndex (wiperindex.com), CC BY 4.0.",
    disclaimer: "Les longueurs sont un guide d'achat. Vérifiez toujours le connecteur du bras et mesurez l'ancien balai avant de commander.",
    models: "modèles",
    allMakes: "Toutes les marques",
    backAll: "Toutes les marques et modèles",
    yearRange: "Plage d'années",
    gapNote: "Seules les années enregistrées au catalogue sont affichées. Si une année manque, cette génération utilise normalement les mêmes longueurs : vérifiez sur le véhicule.",
    faqTitle: "Questions fréquentes",
    q1: "Les balais conducteur et passager ont-ils la même longueur ?",
    a1: "En général non. La plupart des véhicules ont un balai plus long côté conducteur, donc acheter une paire identique est souvent une erreur. Ce tableau indique les deux positions séparément.",
    q2: "La bonne longueur garantit-elle le montage ?",
    a2: "Non. La longueur n'est qu'un élément. Le bras se termine par un connecteur — J-hook, push-button, pinch-tab, side-pin ou bayonet — et le balai doit y correspondre aussi. Quand le connecteur est connu, il est indiqué ci-dessus ; sinon, vérifiez-le sur le véhicule.",
    q3: "D'où viennent ces données ?",
    a3: "Du catalogue WiperIndex, publié sous CC BY 4.0. Les lignes marquées vérifiées ont été comparées à des catalogues indépendants (Rain-X, driverspecs, GarageDex, autopadre, HELLA).",
  },
  de: {
    title: "Wischerblatt-Größentabelle",
    home: "Start",
    sub: "Längen für Fahrer- und Beifahrerseite nach Marke, Modell und Baujahr. Größe finden, dann Wischerblatt wählen.",
    metaTitle: "{m}: Wischerblatt-Größe ({y}) | Lelion",
    metaTitleShort: "{m}: Wischerblatt-Größe | Lelion",
    metaDesc: "{m}: Fahrerblatt {d} Zoll, Beifahrerblatt {p} Zoll{rear}. Vollständige Tabelle nach Baujahr.",
    metaRear: ", Heckwischer {r} Zoll",
    h1: "Wischerblatt-Größentabelle nach Fahrzeug",
    searchCue: "Marke wählen, dann Modell und Baujahr finden.",
    driver: "Fahrerseite",
    passenger: "Beifahrerseite",
    rear: "Heckwischer",
    connector: "Armanschluss",
    year: "Baujahr",
    inches: "Zoll",
    notRecorded: "Nicht erfasst",
    verified: "Geprüft",
    unverified: "Aus Katalog",
    buyTitle: "Passendes LELION-Wischerblatt zu dieser Größe",
    buyNote: "Diese Blätter gibt es in den oben genannten Längen. Prüfen Sie vor der Bestellung den Armanschluss am Fahrzeug.",
    shopBlades: "Wischerblätter ansehen",
    quote: "Großhandelsangebot anfragen",
    attr: "Größendaten: WiperIndex (wiperindex.com), CC BY 4.0.",
    disclaimer: "Längen sind ein Kaufhinweis. Prüfen Sie immer den Armanschluss und messen Sie das alte Blatt vor der Bestellung.",
    models: "Modelle",
    allMakes: "Alle Marken",
    backAll: "Alle Marken und Modelle",
    yearRange: "Baujahre",
    gapNote: "Angezeigt werden die im Katalog erfassten Baujahre. Fehlt ein Jahr, hat diese Generation meist dieselben Längen — am Fahrzeug prüfen.",
    faqTitle: "Häufige Fragen",
    q1: "Sind Fahrer- und Beifahrerblatt gleich lang?",
    a1: "Meist nicht. Bei den meisten Fahrzeugen ist das Fahrerblatt länger, ein gleiches Paar ist daher oft der falsche Kauf. Diese Tabelle nennt beide Positionen getrennt.",
    q2: "Garantiert die richtige Länge die Passform?",
    a2: "Nein. Die Länge ist nur ein Teil. Der Arm endet in einem Anschluss — J-hook, Push-button, Pinch-tab, Side-pin oder Bayonet — und das Blatt muss auch dazu passen. Ist der Anschluss erfasst, steht er oben; sonst am Fahrzeug prüfen.",
    q3: "Woher stammen die Daten?",
    a3: "Aus dem WiperIndex-Katalog, veröffentlicht unter CC BY 4.0. Als geprüft markierte Zeilen wurden mit unabhängigen Katalogen verglichen (Rain-X, driverspecs, GarageDex, autopadre, HELLA).",
  },
  zh: {
    title: "雨刮片尺寸对照表",
    home: "首页",
    sub: "按品牌、车型、年份查询主驾与副驾雨刮片长度。查到尺寸后即可对应选片。",
    metaTitle: "{m} 雨刮片尺寸（{y}）| Lelion",
    metaTitleShort: "{m} 雨刮片尺寸 | Lelion",
    metaDesc: "{m} 雨刮片尺寸：主驾 {d} 英寸，副驾 {p} 英寸{rear}。含完整年份对照表。",
    metaRear: "，后窗 {r} 英寸",
    h1: "按车型查询雨刮片尺寸",
    searchCue: "先选品牌，再找到车型与年份。",
    driver: "主驾侧",
    passenger: "副驾侧",
    rear: "后窗",
    connector: "雨刮臂接口",
    year: "年份",
    inches: "英寸",
    notRecorded: "无记录",
    verified: "已交叉核对",
    unverified: "来自目录",
    buyTitle: "按此尺寸选择 LELION 雨刮片",
    buyNote: "以下雨刮片均有上述长度规格。下单前请确认您车辆的雨刮臂接口类型。",
    shopBlades: "浏览雨刮片",
    quote: "获取批发报价",
    attr: "尺寸数据来源：WiperIndex（wiperindex.com），CC BY 4.0。",
    disclaimer: "长度仅供参考。下单前请务必确认雨刮臂接口，并实测旧雨刮片长度。",
    models: "个车型",
    allMakes: "全部品牌",
    backAll: "全部品牌与车型",
    yearRange: "年份范围",
    gapNote: "表中仅列出目录已记录的年份。若某年未列出，该代车型通常沿用相同长度——请在实车上确认。",
    faqTitle: "常见问题",
    q1: "主驾和副驾的雨刮片长度一样吗？",
    a1: "通常不一样。多数车型主驾侧更长，买成对同长度往往买错。本表将两个位置分别列出。",
    q2: "长度对了就一定能装吗？",
    a2: "不一定。长度只是其中一项。雨刮臂末端是接口——J 型钩、按钮式、捏合式、侧销式或卡口式——雨刮片必须同时匹配接口。表中已记录接口的会显示，未记录的请在实车上确认。",
    q3: "这些数据从哪来？",
    a3: "来自 WiperIndex 目录，以 CC BY 4.0 许可发布。标注「已交叉核对」的行与独立雨刮目录比对过（Rain-X、driverspecs、GarageDex、autopadre、HELLA）。",
  },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const t = COPY[lang] || COPY.en;
  const rows = sizesForModel(slug);
  if (!rows.length) return { title: "Not found" };
  const first = rows[0];
  const years = rows.map((r) => r.year);
  const from = Math.min(...years), to = Math.max(...years);
  const span = from === to ? String(from) : from + "–" + to;
  // Title/description are localised per language. The English pair keeps the
  // original keyword-led wording; other languages use their own template so a
  // Chinese/Spanish/Russian/French/German page never ships an English <title>.
  const modelName = first.make + " " + first.model;
  const rearText = first.rearIn ? (t.metaRear || "").replace("{r}", String(first.rearIn)) : "";
  const fill = (tpl: string) =>
    tpl
      .replace("{m}", modelName)
      .replace("{y}", span)
      .replace("{d}", String(first.driverIn))
      .replace("{p}", String(first.passengerIn))
      .replace("{rear}", rearText);
  const titleFull = fill(t.metaTitle);
  const title = titleFull.length > 68 ? fill(t.metaTitleShort) : titleFull;
  const description = fill(t.metaDesc);
  const canonicalPath = "/" + lang + "/wiper-blade-size/" + slug;
  return {
    metadataBase: new URL("https://www.lelionautopart.com"),
    title,
    description,
    alternates: alternatesWithHreflang("/wiper-blade-size/" + slug, canonicalPath),
    openGraph: { title, description, url: "https://www.lelionautopart.com" + canonicalPath, type: "website", images: [...defaultOgImages] },
    twitter: { card: "summary_large_image", title, description, images: [DEFAULT_OG_IMAGE] },
  };
}

export default async function Page({ params }: Props) {
  const { lang, slug } = await params;
  const t = COPY[lang] || COPY.en;
  const l = (p: string) => "/" + lang + p;
  const rows = sizesForModel(slug);
  if (!rows.length) notFound();

  const first = rows[0];
  const years = rows.map((r) => r.year);
  const from = Math.min(...years), to = Math.max(...years);
  const span = from === to ? String(from) : from + "–" + to;

  // Distinct front lengths this model uses, so the buyer can pick a blade.
  const frontLengths = Array.from(
    new Set(rows.flatMap((r) => [r.driverIn, r.passengerIn]))
  ).filter(Boolean).sort((a, b) => Number(a) - Number(b));

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.lelionautopart.com/" + lang },
      { "@type": "ListItem", position: 2, name: t.title, item: "https://www.lelionautopart.com/" + lang + "/wiper-blade-size" },
      { "@type": "ListItem", position: 3, name: first.make + " " + first.model, item: "https://www.lelionautopart.com/" + lang + "/wiper-blade-size/" + slug },
    ],
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      { "@type": "Question", name: t.q1, acceptedAnswer: { "@type": "Answer", text: t.a1 } },
      { "@type": "Question", name: t.q2, acceptedAnswer: { "@type": "Answer", text: t.a2 } },
      { "@type": "Question", name: t.q3, acceptedAnswer: { "@type": "Answer", text: t.a3 } },
    ],
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />

      <section className="section-dark banner-subpage-photo" style={{ padding: "64px 20px" }}>
        <div className="container">
          {/* Visible breadcrumb matching the BreadcrumbList JSON-LD below.
              "Wiper Blade Size Chart" is a reference section, not a sub-category of
              Products, so the trail is Home / Size Chart / <model>. */}
          <nav aria-label="Breadcrumb" style={{ fontSize: 13, color: "#94a3b8", marginBottom: 14 }}>
            <Link href={l("/")} style={{ color: "#7dd3fc", textDecoration: "underline" }}>{t.home}</Link>
            {" / "}
            <Link href={l("/wiper-blade-size")} style={{ color: "#7dd3fc", textDecoration: "underline" }}>{t.title}</Link>
            {" / "}
            <span aria-current="page" style={{ color: "#e2e8f0" }}>{first.make} {first.model}</span>
          </nav>
          <p style={{ margin: "0 0 10px", fontSize: 13 }}>
            <Link href={l("/wiper-blade-size")} style={{ color: "#7dd3fc" }}>← {t.backAll}</Link>
          </p>
          <h1 className="hero-title" style={{ fontSize: "clamp(26px, 3.6vw, 38px)", marginBottom: 12 }}>
            {first.make} {first.model} {t.title}
          </h1>
          <p className="hero-subtitle" style={{ marginBottom: 0 }}>
            {t.yearRange}: {span} · {t.driver} {first.driverIn}″ · {t.passenger} {first.passengerIn}″
            {first.rearIn ? " · " + t.rear + " " + first.rearIn + "″" : ""}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-narrow">
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 15 }}>
              <thead>
                <tr style={{ borderBottom: "2px solid #e2e8f0", textAlign: "left" }}>
                  <th style={{ padding: "12px 14px", color: "#0f172a" }}>{t.year}</th>
                  <th style={{ padding: "12px 14px", color: "#0f172a" }}>{t.driver}</th>
                  <th style={{ padding: "12px 14px", color: "#0f172a" }}>{t.passenger}</th>
                  <th style={{ padding: "12px 14px", color: "#0f172a" }}>{t.rear}</th>
                  <th style={{ padding: "12px 14px", color: "#0f172a" }}>{t.connector}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.year} style={{ borderBottom: "1px solid #f1f5f9" }}>
                    <td style={{ padding: "12px 14px", fontWeight: 700 }}>{r.year}</td>
                    <td style={{ padding: "12px 14px" }}>{r.driverIn}″</td>
                    <td style={{ padding: "12px 14px" }}>{r.passengerIn}″</td>
                    <td style={{ padding: "12px 14px", color: r.rearIn ? "inherit" : "#94a3b8" }}>{r.rearIn ? r.rearIn + "″" : "—"}</td>
                    <td style={{ padding: "12px 14px", color: r.connector ? "inherit" : "#94a3b8" }}>
                      {r.connector || t.notRecorded}
                      {r.verified ? (
                        <span style={{ marginLeft: 8, fontSize: 11, fontWeight: 700, color: "#047857", background: "#ecfdf5", padding: "2px 7px", borderRadius: 4 }}>{t.verified}</span>
                      ) : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p style={{ marginTop: 12, fontSize: 13, color: "#94a3b8", lineHeight: 1.6 }}>{t.gapNote}</p>

          <div className="card" style={{ marginTop: 34, padding: 24 }}>
            <h2 style={{ fontSize: 18, fontWeight: 800, margin: "0 0 10px" }}>{t.buyTitle}</h2>
            <p style={{ color: "#475569", fontSize: 14, lineHeight: 1.65, margin: "0 0 14px" }}>{t.buyNote}</p>
            <p style={{ fontSize: 14, margin: "0 0 16px", color: "#0f172a" }}>
              {frontLengths.map((len) => len + "″").join(" · ")}
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href={l("/products")} style={{ padding: "11px 22px", background: "var(--accent-strong)", color: "#fff", borderRadius: 8, textDecoration: "none", fontWeight: 600, fontSize: 14 }}>{t.shopBlades}</Link>
              <Link href={l("/contact")} style={{ padding: "11px 22px", border: "1px solid #0284c7", color: "var(--accent-strong)", borderRadius: 8, textDecoration: "none", fontWeight: 600, fontSize: 14, background: "#fff" }}>{t.quote}</Link>
            </div>
          </div>

          <h2 style={{ fontSize: 20, fontWeight: 800, margin: "44px 0 16px" }}>{t.faqTitle}</h2>
          <div className="faq-item"><h3 className="faq-question" style={{ cursor: "default" }}>{t.q1}</h3><div className="faq-answer"><div className="faq-answer-inner"><p>{t.a1}</p></div></div></div>
          <div className="faq-item"><h3 className="faq-question" style={{ cursor: "default" }}>{t.q2}</h3><div className="faq-answer"><div className="faq-answer-inner"><p>{t.a2}</p></div></div></div>
          <div className="faq-item"><h3 className="faq-question" style={{ cursor: "default" }}>{t.q3}</h3><div className="faq-answer"><div className="faq-answer-inner"><p>{t.a3}</p></div></div></div>

          <p style={{ marginTop: 34, fontSize: 13, color: "#94a3b8" }}>
            {t.attr}{" "}
            <a href="https://wiperindex.com" rel="noopener nofollow" style={{ color: "#94a3b8" }}>wiperindex.com</a>
          </p>
          <p style={{ marginTop: 6, fontSize: 13, color: "#94a3b8" }}>{t.disclaimer}</p>
        </div>
      </section>
    </main>
  );
}
