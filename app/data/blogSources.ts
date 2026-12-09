/**
 * Blog byline + source notes.
 *
 * Two jobs:
 *  1. Give every article a visible byline ("Written by … / Updated …") so the
 *     page carries an author and a date the way Google's and the AI answer
 *     engines' quality signals expect.
 *  2. Give every article an explicit "Sources" block. Where an article leans on
 *     an outside document, that document is listed with its URL. Where an
 *     article draws only on our own production and export experience, the block
 *     says so plainly instead of inventing a citation.
 *
 * Nothing here is generated: every entry is a real document we actually used,
 * or an honest statement that no outside document was used.
 */

export type BlogSource = {
  /** Visible text of the reference. */
  label: string;
  /** Absolute URL, only for things a reader can open. */
  url?: string;
  /** Optional short note (publisher, date, what it was used for). */
  note?: string;
};

export type BlogSourceBlock = {
  heading: string;
  intro: string;
  items: BlogSource[];
};

type BylineLabels = {
  writtenBy: string;
  published: string;
  updated: string;
  reviewedBy: string;
  reviewedNote: string;
  sourcesHeading: string;
  sourcesIntro: string;
  sourcesIntroOurs: string;
};

export const BLOG_BYLINE_LABELS: Record<string, BylineLabels> = {
  en: {
    writtenBy: "Written by",
    published: "Published",
    updated: "Last updated",
    reviewedBy: "Reviewed by",
    reviewedNote: "Technical review: Lelion engineering and export teams",
    sourcesHeading: "Sources",
    sourcesIntro: "Documents and standards this article draws on:",
    sourcesIntroOurs:
      "This article draws on Lelion's own production, testing and export records. No outside data set is cited, and no market-size figure is quoted.",
  },
  es: {
    writtenBy: "Escrito por",
    published: "Publicado",
    updated: "Última actualización",
    reviewedBy: "Revisado por",
    reviewedNote: "Revisión técnica: equipos de ingeniería y exportación de Lelion",
    sourcesHeading: "Fuentes",
    sourcesIntro: "Documentos y normas en los que se basa este artículo:",
    sourcesIntroOurs:
      "Este artículo se basa en los registros propios de producción, ensayos y exportación de Lelion. No se cita ningún conjunto de datos externo ni se aporta cifra de tamaño de mercado.",
  },
  ru: {
    writtenBy: "Автор",
    published: "Опубликовано",
    updated: "Обновлено",
    reviewedBy: "Проверено",
    reviewedNote: "Техническая проверка: инженерная служба и экспортный отдел Lelion",
    sourcesHeading: "Источники",
    sourcesIntro: "Документы и стандарты, на которые опирается статья:",
    sourcesIntroOurs:
      "Статья основана на собственных данных Lelion по производству, испытаниям и экспорту. Внешние наборы данных не цитируются, объём рынка не приводится.",
  },
  fr: {
    writtenBy: "Rédigé par",
    published: "Publié le",
    updated: "Dernière mise à jour",
    reviewedBy: "Vérifié par",
    reviewedNote: "Relecture technique : équipes ingénierie et export de Lelion",
    sourcesHeading: "Sources",
    sourcesIntro: "Documents et normes sur lesquels s'appuie cet article :",
    sourcesIntroOurs:
      "Cet article s'appuie sur les données de production, d'essai et d'export de Lelion. Aucun jeu de données externe n'est cité et aucune taille de marché n'est avancée.",
  },
  de: {
    writtenBy: "Verfasst von",
    published: "Veröffentlicht",
    updated: "Zuletzt aktualisiert",
    reviewedBy: "Geprüft von",
    reviewedNote: "Fachliche Prüfung: Technik- und Exportteam von Lelion",
    sourcesHeading: "Quellen",
    sourcesIntro: "Dokumente und Normen, auf die sich dieser Artikel stützt:",
    sourcesIntroOurs:
      "Dieser Artikel stützt sich auf die eigenen Produktions-, Prüf- und Exportdaten von Lelion. Es werden keine externen Datensätze zitiert und keine Marktgrößen genannt.",
  },
  zh: {
    writtenBy: "作者",
    published: "发布于",
    updated: "最后更新",
    reviewedBy: "审校",
    reviewedNote: "技术审校：Lelion 工程与出口团队",
    sourcesHeading: "信息来源",
    sourcesIntro: "本文参考的文件与标准：",
    sourcesIntroOurs:
      "本文依据 Lelion 自身的生产、检测与出口记录撰写，未引用外部数据集，也未给出任何市场规模数字。",
  },
};

const GEP_REPORT: BlogSource = {
  label:
    "GEP Research — China Wiper Industry In-depth Analysis and Outlook Report (2026, GEP10BYIJA)",
  url: "https://www.gepresearch.com/80/view-1309618-1.html",
  note: "Published 2026-11-03. Used for the three regulatory directions only; the report publishes no market-size figures.",
};

const ISO_9001: BlogSource = {
  label: "ISO 9001 — Quality management systems (ISO/TC 176)",
  url: "https://www.iso.org/standard/62085.html",
};

const SAE_J903: BlogSource = {
  label: "SAE J903 — Passenger car windshield wiper systems",
  url: "https://www.sae.org/standards/content/j903_201105/",
};

const SGS: BlogSource = {
  label: "SGS — third-party testing and inspection services",
  url: "https://www.sgs.com/",
};

/** Posts that rest on an identifiable outside document. */
const SOURCES_BY_POST: Record<string, BlogSource[]> = {
  "china-wiper-industry-2026-regulation": [GEP_REPORT],
  "wiper-blade-quality-certifications-explained": [ISO_9001, SAE_J903, SGS],
  "wiper-blade-quality-testing-guide": [SAE_J903, SGS],
  "automotive-aftermarket-trends-2026": [GEP_REPORT],
};

export function getBlogSourceBlock(
  postId: string,
  lang: string
): BlogSourceBlock | null {
  const labels = BLOG_BYLINE_LABELS[lang] || BLOG_BYLINE_LABELS.en;
  const items = SOURCES_BY_POST[postId];
  if (items && items.length) {
    return {
      heading: labels.sourcesHeading,
      intro: labels.sourcesIntro,
      items,
    };
  }
  return {
    heading: labels.sourcesHeading,
    intro: labels.sourcesIntroOurs,
    items: [],
  };
}
