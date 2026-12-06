/**
 * Labels for the wiper-size section, in all six locales.
 *
 * Kept in one place because four different components need them (footer,
 * homepage band, product page reverse link, blog block) and duplicating six
 * translations four times is how the locales drift apart.
 */
export type WiperSizeLabelKey =
  | "nav"
  | "homeTitle"
  | "homeSub"
  | "homeCta"
  | "productTitle"
  | "productSub"
  | "blogTitle"
  | "blogSub"
  | "indexTitle"
  | "home";

export const WIPER_SIZE_LABELS: Record<string, Record<WiperSizeLabelKey, string>> = {
  en: {
    nav: "Wiper Blade Sizes",
    homeTitle: "Find the right wiper blade size for your vehicle",
    homeSub:
      "Driver, passenger and rear blade lengths by make, model and year \u2014 then match the size to a blade.",
    homeCta: "Open the size chart",
    productTitle: "Which vehicles use these lengths?",
    productSub:
      "Look up your vehicle in the size chart to confirm both front blade lengths before ordering.",
    blogTitle: "Related: wiper blade sizes by vehicle",
    blogSub: "Check the driver and passenger lengths for your model year before specifying an order.",
    indexTitle: "Wiper Blade Size Chart",
    home: "Home",
  },
  es: {
    nav: "Medidas de escobillas",
    homeTitle: "Encuentre la medida correcta de escobilla para su veh\u00edculo",
    homeSub:
      "Longitudes del conductor, acompa\u00f1ante y trasera por marca, modelo y a\u00f1o; luego elija la escobilla.",
    homeCta: "Abrir la tabla de medidas",
    productTitle: "\u00bfQu\u00e9 veh\u00edculos usan estas longitudes?",
    productSub:
      "Consulte su veh\u00edculo en la tabla para confirmar ambas longitudes delanteras antes de pedir.",
    blogTitle: "Relacionado: medidas de escobillas por veh\u00edculo",
    blogSub: "Compruebe las longitudes del conductor y del acompa\u00f1ante para su a\u00f1o antes de pedir.",
    indexTitle: "Tabla de medidas de escobillas",
    home: "Inicio",
  },
  ru: {
    nav: "\u0420\u0430\u0437\u043c\u0435\u0440\u044b \u0449\u0451\u0442\u043e\u043a",
    homeTitle: "\u041d\u0430\u0439\u0434\u0438\u0442\u0435 \u043f\u0440\u0430\u0432\u0438\u043b\u044c\u043d\u044b\u0439 \u0440\u0430\u0437\u043c\u0435\u0440 \u0449\u0451\u0442\u043e\u043a \u0434\u043b\u044f \u0432\u0430\u0448\u0435\u0433\u043e \u0430\u0432\u0442\u043e\u043c\u043e\u0431\u0438\u043b\u044f",
    homeSub:
      "\u0414\u043b\u0438\u043d\u044b \u0449\u0451\u0442\u043e\u043a \u0441\u043e \u0441\u0442\u043e\u0440\u043e\u043d\u044b \u0432\u043e\u0434\u0438\u0442\u0435\u043b\u044f, \u043f\u0430\u0441\u0441\u0430\u0436\u0438\u0440\u0430 \u0438 \u0437\u0430\u0434\u043d\u0435\u0439 \u043f\u043e \u043c\u0430\u0440\u043a\u0435, \u043c\u043e\u0434\u0435\u043b\u0438 \u0438 \u0433\u043e\u0434\u0443.",
    homeCta: "\u041e\u0442\u043a\u0440\u044b\u0442\u044c \u0442\u0430\u0431\u043b\u0438\u0446\u0443",
    productTitle: "\u041a\u0430\u043a\u0438\u0435 \u0430\u0432\u0442\u043e\u043c\u043e\u0431\u0438\u043b\u0438 \u0438\u0441\u043f\u043e\u043b\u044c\u0437\u0443\u044e\u0442 \u044d\u0442\u0438 \u0434\u043b\u0438\u043d\u044b?",
    productSub:
      "\u041d\u0430\u0439\u0434\u0438\u0442\u0435 \u0441\u0432\u043e\u0439 \u0430\u0432\u0442\u043e\u043c\u043e\u0431\u0438\u043b\u044c \u0432 \u0442\u0430\u0431\u043b\u0438\u0446\u0435, \u0447\u0442\u043e\u0431\u044b \u043f\u043e\u0434\u0442\u0432\u0435\u0440\u0434\u0438\u0442\u044c \u0434\u043b\u0438\u043d\u044b \u043f\u0435\u0440\u0435\u0434\u043d\u0438\u0445 \u0449\u0451\u0442\u043e\u043a.",
    blogTitle: "\u0421\u043c\u043e\u0442\u0440\u0438\u0442\u0435 \u0442\u0430\u043a\u0436\u0435: \u0440\u0430\u0437\u043c\u0435\u0440\u044b \u0449\u0451\u0442\u043e\u043a \u043f\u043e \u0430\u0432\u0442\u043e\u043c\u043e\u0431\u0438\u043b\u044f\u043c",
    blogSub: "\u041f\u0440\u043e\u0432\u0435\u0440\u044c\u0442\u0435 \u0434\u043b\u0438\u043d\u044b \u0434\u043b\u044f \u0441\u0432\u043e\u0435\u0433\u043e \u0433\u043e\u0434\u0430 \u043f\u0435\u0440\u0435\u0434 \u0437\u0430\u043a\u0430\u0437\u043e\u043c.",
    indexTitle: "\u0422\u0430\u0431\u043b\u0438\u0446\u0430 \u0440\u0430\u0437\u043c\u0435\u0440\u043e\u0432 \u0449\u0451\u0442\u043e\u043a",
    home: "\u0413\u043b\u0430\u0432\u043d\u0430\u044f",
  },
  fr: {
    nav: "Tailles de balais",
    homeTitle: "Trouvez la bonne taille de balai pour votre v\u00e9hicule",
    homeSub:
      "Longueurs c\u00f4t\u00e9 conducteur, passager et arri\u00e8re par marque, mod\u00e8le et ann\u00e9e, puis choisissez le balai.",
    homeCta: "Ouvrir le tableau des tailles",
    productTitle: "Quels v\u00e9hicules utilisent ces longueurs ?",
    productSub:
      "Consultez votre v\u00e9hicule dans le tableau pour confirmer les deux longueurs avant de commander.",
    blogTitle: "\u00c0 lire aussi : tailles de balais par v\u00e9hicule",
    blogSub: "V\u00e9rifiez les longueurs conducteur et passager pour votre ann\u00e9e avant de commander.",
    indexTitle: "Tableau des tailles de balais",
    home: "Accueil",
  },
  de: {
    nav: "Wischerblatt-Gr\u00f6\u00dfen",
    homeTitle: "Die richtige Wischerblattgr\u00f6\u00dfe f\u00fcr Ihr Fahrzeug",
    homeSub:
      "L\u00e4ngen f\u00fcr Fahrer, Beifahrer und Heck nach Marke, Modell und Baujahr, dann das Blatt w\u00e4hlen.",
    homeCta: "Gr\u00f6\u00dfentabelle \u00f6ffnen",
    productTitle: "Welche Fahrzeuge nutzen diese L\u00e4ngen?",
    productSub:
      "Suchen Sie Ihr Fahrzeug in der Tabelle, um beide Frontl\u00e4ngen vor der Bestellung zu pr\u00fcfen.",
    blogTitle: "Auch interessant: Wischerblattgr\u00f6\u00dfen nach Fahrzeug",
    blogSub: "Pr\u00fcfen Sie Fahrer- und Beifahrerl\u00e4nge f\u00fcr Ihr Baujahr vor der Bestellung.",
    indexTitle: "Wischerblatt-Gr\u00f6\u00dfentabelle",
    home: "Start",
  },
  zh: {
    nav: "雨刮尺寸查询",
    homeTitle: "查询您车型的雨刮片尺寸",
    homeSub: "按品牌、车型、年份查主驾、副驾与后窗雨刮长度，再去对应选片。",
    homeCta: "打开尺寸对照表",
    productTitle: "这些长度适配哪些车型？",
    productSub: "在尺寸对照表中查询您的车型，确认主副驾两个长度后再下单。",
    blogTitle: "相关：按车型查雨刮尺寸",
    blogSub: "下单前先确认您年款的主驾与副驾长度。",
    indexTitle: "雨刮片尺寸对照表",
    home: "首页",
  },
};
