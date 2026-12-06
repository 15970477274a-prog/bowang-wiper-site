import Link from "next/link";
import type { Metadata } from "next";
import { WIPER_MODELS, WIPER_MAKES } from "../../data/wiperSizeData";
import { alternatesWithHreflang, defaultOgImages, DEFAULT_OG_IMAGE } from "../../../lib/hreflang";

type Props = { params: Promise<{ lang: string }> };
const locales = ["en", "es", "ru", "fr", "de", "zh"] as const;

/** Size data is not available in every locale's wording; fall back to English. */
const T: Record<string, Record<string, string>> = {
  en: {
    title: "Wiper Blade Size Chart",
    home: "Home",
    sub: "Driver and passenger wiper blade lengths by vehicle make, model and year. Find the size, then match it to a blade.",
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
  const { lang } = await params;
  const t = T[lang] || T.en;
  const title = t.title + " | Lelion Autoparts";
  const canonicalPath = "/" + lang + "/wiper-blade-size";
  return {
    metadataBase: new URL("https://www.lelionautopart.com"),
    title,
    description: t.sub,
    alternates: alternatesWithHreflang("/wiper-blade-size", canonicalPath),
    openGraph: {
      title,
      description: t.sub,
      url: "https://www.lelionautopart.com" + canonicalPath,
      type: "website",
      images: [...defaultOgImages],
    },
    twitter: { card: "summary_large_image", title, description: t.sub, images: [DEFAULT_OG_IMAGE] },
  };
}

export default async function Page({ params }: Props) {
  const { lang } = await params;
  const t = T[lang] || T.en;
  const l = (p: string) => "/" + lang + p;

  const byMake = new Map<string, typeof WIPER_MODELS>();
  for (const m of WIPER_MODELS) {
    const arr = byMake.get(m.make) || [];
    arr.push(m);
    byMake.set(m.make, arr);
  }
  const makes = WIPER_MAKES;

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.lelionautopart.com/" + lang },
      { "@type": "ListItem", position: 2, name: t.title, item: "https://www.lelionautopart.com/" + lang + "/wiper-blade-size" },
    ],
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <section className="section-dark" style={{ padding: "70px 20px" }}>
        <div className="container">
          {/* Visible breadcrumb. The BreadcrumbList JSON-LD already described this
              trail but nothing on the page showed it, which is exactly the markup /
              visible-content mismatch Google warns about. */}
          <nav aria-label="Breadcrumb" style={{ fontSize: 13, color: "#94a3b8", marginBottom: 16 }}>
            <Link href={l("/")} style={{ color: "#7dd3fc", textDecoration: "underline" }}>{t.home}</Link>
            {" / "}
            <span aria-current="page" style={{ color: "#e2e8f0" }}>{t.title}</span>
          </nav>
          <h1 className="hero-title" style={{ fontSize: "clamp(28px, 4vw, 42px)", marginBottom: 14 }}>{t.h1}</h1>
          <p className="hero-subtitle" style={{ marginBottom: 0, maxWidth: 760 }}>{t.sub}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p style={{ color: "#64748b", marginBottom: 30 }}>{t.searchCue}</p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 28 }}>
            {makes.map((make) => {
              const list = byMake.get(make) || [];
              return (
                <div key={make}>
                  <h2 style={{ fontSize: 17, fontWeight: 800, color: "#0f172a", margin: "0 0 12px", paddingBottom: 8, borderBottom: "2px solid #e2e8f0" }}>
                    {make}
                    <span style={{ fontSize: 12, fontWeight: 600, color: "#94a3b8", marginLeft: 8 }}>{list.length}</span>
                  </h2>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                    {list.map((m) => (
                      <li key={m.slug} style={{ marginBottom: 7 }}>
                        <Link href={l("/wiper-blade-size/" + m.slug)} style={{ color: "#0369a1", textDecoration: "none", fontSize: 14 }}>
                          {m.model}
                          <span style={{ color: "#94a3b8", fontSize: 12 }}>
                            {" "}({m.yearFrom}{m.yearTo !== m.yearFrom ? "–" + m.yearTo : ""})
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <p style={{ marginTop: 44, fontSize: 13, color: "#94a3b8" }}>
            {t.attr}{" "}
            <a href="https://wiperindex.com" rel="noopener nofollow" style={{ color: "#94a3b8" }}>wiperindex.com</a>
          </p>
          <p style={{ marginTop: 6, fontSize: 13, color: "#94a3b8" }}>{t.disclaimer}</p>
        </div>
      </section>
    </main>
  );
}
