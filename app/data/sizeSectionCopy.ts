/**
 * Body copy for the "find the right size" strip on the home page.
 *
 * The strip used to carry a single 169-character line while acting as the only
 * link into 278 size pages (one per vehicle). These paragraphs come from the
 * December 2026 copy pass and stay inside 40-60 words (150-300 characters for
 * Chinese). Every claim traces to something already on the site:
 *
 *   12-28 inches          the 12 rows of the /packing master table
 *   above 28 inches       the #above-28-inches block on /packing (32" bus carton)
 *   U-Hook 9x3 / 9x4      BW-808 technicalDetails -> Adapter Type
 *   rocker/slide/button   BW-808 technicalDetails -> Adapter Types
 *
 * `anchor` is the phrase inside `text` that links to /{lang}/wiper-blade-size.
 * It has to be a substring of that locale's paragraph, so English and Russian
 * use the inflected form that actually appears in the sentence rather than the
 * dictionary headword. Do not "polish" these strings: word counts and the banned
 * claim list were verified against this exact wording.
 */
export type SizeCopy = { text: string; anchor: string };

export const sizeSectionCopy: Record<"en" | "es" | "ru" | "fr" | "de" | "zh", SizeCopy> = {
  en: {
    text: "Three checks settle the size. Blade length: measure the blade currently fitted; most passenger-car blades fall between 12 and 28 inches. Connector: confirm U-Hook 9x3 or 9x4, or a rocker, slide or button arm. Then match model and year in our size guide before ordering.",
    anchor: "size guide",
  },
  es: {
    text: "Tres comprobaciones resuelven la medida. Longitud: mida la escobilla montada; la mayoría de turismos usa entre 12 y 28 pulgadas. Conector: confirme U-Hook 9x3 o 9x4, o un brazo rocker, slide o button. Después cruce modelo y año en nuestra guía de medidas.",
    anchor: "guía de medidas",
  },
  ru: {
    text: "Размер определяется тремя проверками. Длина: измерьте установленную щётку; у легковых машин это обычно 12–28 дюймов. Крепление: уточните U-Hook 9x3 или 9x4, либо рычаг rocker, slide или button. Затем сверьте модель и год в нашем подборе размеров — и только после этого оформляйте заказ.",
    anchor: "подборе размеров",
  },
  fr: {
    text: "Trois vérifications suffisent. Longueur : mesurez le balai en place ; la plupart des voitures particulières utilisent 12 à 28 pouces. Connecteur : vérifiez U-Hook 9x3 ou 9x4, ou un bras rocker, slide ou button. Croisez ensuite modèle et année dans notre guide des tailles.",
    anchor: "guide des tailles",
  },
  de: {
    text: "Drei Prüfungen klären die Größe. Länge: den montierten Wischer messen; bei Pkw liegt er meist zwischen 12 und 28 Zoll. Anschluss: U-Hook 9x3 oder 9x4 prüfen, oder einen rocker-, slide- oder button-Arm. Danach Modell und Baujahr in unserer Größenübersicht abgleichen.",
    anchor: "Größenübersicht",
  },
  zh: {
    text: "定尺寸只需三步。第一步看长度：先量车上现有那支刀片，乘用车主流区间是 12–28 英寸，超过 28 英寸的多为大巴与卡车规格，另算。第二步看接口：确认是 U-Hook 9x3 还是 9x4，或者 rocker、slide、button 这几种非 U 型臂。第三步核对车型与年份，再到尺寸选型库里查对应规格。三项都对上再下单。",
    anchor: "尺寸选型库",
  },
};
