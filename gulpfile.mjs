import gulp from "gulp";
import fileInclude from "gulp-file-include";
import i18n from "gulp-i18n-localize";
import path from "path";
import {
  copyFileSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  statSync,
  writeFileSync,
} from "fs";
import { deleteAsync } from "del";
import sitemap from "gulp-sitemap";
import entities from "gulp-html-entities";
import flatten from "gulp-flatten";

/* eBooks and downloads removed from delete/copy methods as these assets are static */
const paths = {
  specificHtml: [
    "src/pages/**/*.html",
    "!src/pages/pagesInDev/*.html",
    "!src/pages/customs-recovery.html",
  ],
  i18n: "src/i18n/tdr-app-v2-en/**/",
  blocks: "src/blocks/",
  dist: "dist/tdr-app-v2-en",
  indexNowKey: "5b12ffa958b38b167141d7da21023980.txt",
  assets: {
    css: "src/css/**/*",
    js: "src/js/**/*",
    images: "src/images/**/*",
    include: "src/include/**/*",
  },
};

// Function to dynamically determine available locales
const getLocales = () => {
  const locales = readdirSync(path.join("src", "i18n")).filter((file) =>
    statSync(path.join("src", "i18n", file)).isDirectory() &&
    readdirSync(path.join("src", "i18n", file)).includes("index.json"),
  );
  return locales;
};

// Task to process and localize the specific HTML files
export const buildSpecificHtml = () => {
  const locales = getLocales();
  return gulp
    .src(paths.specificHtml)
    .pipe(
      fileInclude({
        prefix: "@@",
        basepath: "@root",
      }),
    )
    .pipe(
      i18n({
        locales: locales,
        localeDir: path.resolve("src", "i18n"),
        schema: "",
      }),
    )
    .pipe(entities("decode"))
    .pipe(flatten())
    .pipe(gulp.dest("dist/tdr-app-v2-en"));
};

const hreflangGroups = {
  europe: [
    ["fr", "https://fr.tradedutyrefund.com/customs-recovery.html"],
    ["de", "https://de.tradedutyrefund.com/customs-recovery.html"],
    ["it", "https://it.tradedutyrefund.com/customs-recovery.html"],
    ["es", "https://es.tradedutyrefund.com/customs-recovery.html"],
    ["pl", "https://pl.tradedutyrefund.com/customs-recovery.html"],
  ],
  china: [["zh-CN", "https://zh.tradedutyrefund.com/index.html"]],
  india: [
    ["en-IN", "https://in.tradedutyrefund.com/index.html"],
    ["hi-IN", "https://hi.tradedutyrefund.com/index.html"],
  ],
};

const localizedLandingLocales = [
  {
    source: "tdr-app-v2-fr",
    legacyDestination: "fr",
    filename: "customs-recovery.html",
    canonicalUrl: "https://fr.tradedutyrefund.com/customs-recovery.html",
    hreflangGroup: "europe",
  },
  {
    source: "tdr-app-v2-de",
    legacyDestination: "de",
    filename: "customs-recovery.html",
    canonicalUrl: "https://de.tradedutyrefund.com/customs-recovery.html",
    hreflangGroup: "europe",
  },
  {
    source: "tdr-app-v2-it",
    legacyDestination: "it",
    filename: "customs-recovery.html",
    canonicalUrl: "https://it.tradedutyrefund.com/customs-recovery.html",
    hreflangGroup: "europe",
  },
  {
    source: "tdr-app-v2-es",
    legacyDestination: "es",
    filename: "customs-recovery.html",
    canonicalUrl: "https://es.tradedutyrefund.com/customs-recovery.html",
    hreflangGroup: "europe",
  },
  {
    source: "tdr-app-v2-pl",
    legacyDestination: "pl",
    filename: "customs-recovery.html",
    canonicalUrl: "https://pl.tradedutyrefund.com/customs-recovery.html",
    hreflangGroup: "europe",
  },
  {
    source: "tdr-app-v2-zh",
    legacyDestination: "zh",
    filename: "index.html",
    canonicalUrl: "https://zh.tradedutyrefund.com/index.html",
    hreflangGroup: "china",
  },
  {
    source: "tdr-app-v2-en-in",
    legacyDestination: "in",
    filename: "index.html",
    canonicalUrl: "https://in.tradedutyrefund.com/index.html",
    hreflangGroup: "india",
  },
  {
    source: "tdr-app-v2-hi",
    legacyDestination: "hi",
    filename: "index.html",
    canonicalUrl: "https://hi.tradedutyrefund.com/index.html",
    hreflangGroup: "india",
  },
];
const getLandingOutputDirectories = ({ source }) => [path.join("dist", source)];

// Task to clean generated site and localized landing outputs
const cleandist = () => {
  const localizedLandingFiles = localizedLandingLocales.flatMap(
    ({ source, legacyDestination }) =>
      [legacyDestination, source].flatMap((directory) =>
        ["html", "css", "js"].map((extension) => `dist/${directory}/*.${extension}`),
      ),
  );

  return deleteAsync([
    "dist/tdr-app-v2-en/*.html",
    "dist/tdr-app-v2-en/*.md",
    "dist/tdr-app-v2-en/css",
    "dist/tdr-app-v2-en/js",
    "dist/tdr-app-v2-en/images",
    ...localizedLandingFiles,
  ]);
};

const localizedLandingTemplate = "src/pages/customs-recovery.html";
const localizedLandingAssets = {
  css: "src/css/custom/customs-recovery.css",
  js: "src/js/customs-recovery.js",
};
const renderHreflangs = (group) =>
  group
    .map(
      ([language, url]) =>
        `<link rel="alternate" hreflang="${language}" href="${url}">`,
    )
    .join("\n  ");
const rawLandingMarkupKeys = new Set([
  "generated.hreflang",
  "generated.caseStudy",
  "generated.solutions",
]);

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const solutionIcons = [
  '<svg viewBox="0 0 24 24"><path d="M4 8.5h10.5a3 3 0 0 1 0 6H8.2M4 8.5l3-3M4 8.5l3 3M20 15.5H9.5a3 3 0 0 1 0-6h6.3M20 15.5l-3 3M20 15.5l-3-3"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M12 3.5v17M17 7.5c0-1.7-2.1-3-5-3S7 5.8 7 7.5 9.1 10.4 12 11s5 1.8 5 3.5-2.1 3-5 3-5-1.3-5-3M5 6.5h2M5 17.5h2"/></svg>',
  '<svg viewBox="0 0 24 24"><path d="M4 7.5h13.5a3 3 0 0 1 0 6H8.2M4 7.5l3-3M4 7.5l3 3M20 16.5H6.5a3 3 0 0 1 0-6h9.3M20 16.5l-3 3M20 16.5l-3-3"/></svg>',
];

const requireText = (value, label, source) => {
  if (typeof value !== "string") {
    throw new Error(`Missing landing text "${label}" for "${source}"`);
  }
  return value;
};

const renderCaseStep = (title, subtitle, amount, details, toggleLabel, source) => {
  if (!Array.isArray(details)) {
    throw new Error(`Missing landing details for "${title}" in "${source}"`);
  }

  return `
    <article class="case-step">
      <div class="case-step-heading">
        <div>
          <h3>${escapeHtml(requireText(title, "case step title", source))}</h3>
          <p>${escapeHtml(requireText(subtitle, "case step subtitle", source))}</p>
        </div>
        <strong class="step-amount">${escapeHtml(requireText(amount, "case step amount", source))}</strong>
      </div>
      <details class="case-details">
        <summary>${escapeHtml(toggleLabel)}</summary>
        <ul>${details
          .map((detail) => `<li>${escapeHtml(requireText(detail, "case detail", source))}</li>`)
          .join("")}</ul>
      </details>
    </article>`;
};

const renderCasePanel = (market, caseStudy, source, index) => {
  const label = requireText(caseStudy.tabs[market], `case_study.tabs.${market}`, source);
  const scenario = caseStudy[`${market}_scenario`];
  if (!scenario) {
    throw new Error(`Missing landing scenario "${market}" for "${source}"`);
  }

  const panelContent = Array.isArray(scenario.blocks)
    ? `<div class="case-steps">${scenario.blocks
        .map((block) =>
          renderCaseStep(
            block.title,
            block.net_savings && block.net_savings.badge,
            block.net_savings && block.net_savings.amount,
            block.details,
            caseStudy.toggle_label,
            source,
          ),
        )
        .join("")}</div>
      <div class="case-panel-cta">
        <a class="action action-primary case-cta" href="#contact">${escapeHtml(
          requireText(caseStudy.cta, "case_study.cta", source),
        )}</a>
      </div>`
    : (() => {
        const steps = [scenario.step1, scenario.step2].filter(Boolean);
        if (!steps.length || !scenario.net_savings) {
          throw new Error(`Invalid legacy scenario "${market}" for "${source}"`);
        }

        return `<div class="case-steps">${steps
          .map((step) =>
            renderCaseStep(
              step.title,
              step.subtitle,
              step.amount,
              step.details,
              caseStudy.toggle_label,
              source,
            ),
          )
          .join("")}</div>
          <div class="net-savings">
            <div class="net-copy">
              <span>${escapeHtml(
                requireText(
                  scenario.net_savings.label,
                  `case_study.${market}_scenario.net_savings.label`,
                  source,
                ),
              )}</span>
              <strong>${escapeHtml(
                requireText(scenario.net_savings.amount, "net savings amount", source),
              )}</strong>
              <small>${escapeHtml(
                requireText(scenario.net_savings.badge, "net savings badge", source),
              )}</small>
            </div>
            <a class="action action-primary case-cta" href="#contact">${escapeHtml(
              requireText(caseStudy.cta, "case_study.cta", source),
            )}</a>
          </div>`;
      })();

  return `<section class="case-panel" id="case-${market}" aria-label="${escapeHtml(
    label,
  )}" data-case-panel="${market}"${index ? " hidden" : ""}>
    ${panelContent}
  </section>`;
};

const renderCaseStudy = (caseStudy, source) => {
  const markets = ["us", "uk", "eu"].filter((market) => caseStudy.tabs[market]);
  if (markets.length < 2) {
    throw new Error(`Expected two or three case study tabs for "${source}"`);
  }

  const tabs = markets
    .map(
      (market, index) =>
        `<a class="case-tab" href="#case-${market}" data-case-tab="${market}"${
          index ? "" : ' aria-current="true"'
        }>${escapeHtml(
          requireText(caseStudy.tabs[market], `case_study.tabs.${market}`, source),
        )}</a>`,
    )
    .join("");
  const panels = markets
    .map((market, index) => renderCasePanel(market, caseStudy, source, index))
    .join("");

  return `<nav class="case-tabs" data-tab-count="${markets.length}" aria-label="${escapeHtml(
    requireText(caseStudy.title, "case_study.title", source),
  )}">${tabs}</nav>${panels}`;
};

const renderSolutions = (solutions, source) => {
  const cards = solutions.us_drawback_title
    ? [
        [solutions.us_drawback_title, solutions.us_drawback_desc],
        [solutions.uk_drawback_title, solutions.uk_drawback_desc],
        [solutions.eu_drawback_title, solutions.eu_drawback_desc],
      ]
    : [
        [solutions.us_uk_title, solutions.us_uk_desc],
        [solutions.eu_drawback_title, solutions.eu_drawback_desc],
        [solutions.rgr_title, solutions.rgr_desc],
      ];

  return cards
    .map(([title, description], index) => {
      const cardTitle = requireText(title, `solutions card ${index + 1} title`, source);
      const cardDescription = requireText(
        description,
        `solutions card ${index + 1} description`,
        source,
      );
      return `<article class="solution">
        <span class="solution-icon" aria-hidden="true">${solutionIcons[index]}</span>
        <h3>${escapeHtml(cardTitle)}</h3>
        <p>${escapeHtml(cardDescription)}</p>
      </article>`;
    })
    .join("");
};

export const buildLocalizedLanding = async () => {
  const template = readFileSync(localizedLandingTemplate, "utf8");

  localizedLandingLocales.forEach(
    ({ source, filename, canonicalUrl, hreflangGroup }) => {
      const data = JSON.parse(
        readFileSync(path.join("src", "i18n", source, "landing.json"), "utf8"),
      );
      const renderData = {
        ...data,
        generated: {
          canonicalUrl,
          hreflang: renderHreflangs(hreflangGroups[hreflangGroup]),
          caseStudy: renderCaseStudy(data.case_study, source),
          solutions: renderSolutions(data.solutions, source),
        },
      };
      const html = template.replace(
        /\{\{([\w.-]+)\}\}/g,
        (match, key) => {
          const value = key.split(".").reduce((current, part) => {
            if (current === undefined || current === null) return undefined;
            return current[part];
          }, renderData);

          if (value === undefined || value === null) {
            throw new Error(`Missing landing translation "${key}" for "${source}"`);
          }

          return rawLandingMarkupKeys.has(key) ? value : escapeHtml(value);
        },
      );

      getLandingOutputDirectories({ source }).forEach((outputDirectory) => {
        mkdirSync(outputDirectory, { recursive: true });
        writeFileSync(path.join(outputDirectory, filename), html);
      });
    },
  );
};

export const copyLocalizedLandingCss = async () => {
  localizedLandingLocales.forEach((locale) => {
    getLandingOutputDirectories(locale).forEach((outputDirectory) => {
      mkdirSync(outputDirectory, { recursive: true });
      copyFileSync(
        localizedLandingAssets.css,
        path.join(outputDirectory, path.basename(localizedLandingAssets.css)),
      );
    });
  });
};

export const copyLocalizedLandingJs = async () => {
  localizedLandingLocales.forEach((locale) => {
    getLandingOutputDirectories(locale).forEach((outputDirectory) => {
      mkdirSync(outputDirectory, { recursive: true });
      copyFileSync(
        localizedLandingAssets.js,
        path.join(outputDirectory, path.basename(localizedLandingAssets.js)),
      );
    });
  });
};

// Task to copy
export const copyCss = () => {
  return gulp
    .src(paths.assets.css)
    .pipe(gulp.dest(path.join(paths.dist, "css")));
};

export const copyJs = () => {
  return gulp.src(paths.assets.js).pipe(gulp.dest(path.join(paths.dist, "js")));
};

export const copyImages = () => {
  return gulp
    .src(paths.assets.images, { encoding: false })
    .pipe(gulp.dest(path.join(paths.dist, "images")));
};

/* export const copyEBook = () => {
  return gulp
    .src(paths.assets.eBook, { encoding: false })
    .pipe(gulp.dest(path.join(paths.dist, "eBook")));
};

export const copyDownloads = () => {
  return gulp
    .src(paths.assets.eBook, { encoding: false })
    .pipe(gulp.dest(path.join(paths.dist, "downloads")));
};
 */
export const copyInclude = () => {
  return gulp
    .src(paths.assets.include, { encoding: false })
    .pipe(gulp.dest(path.join(paths.dist, "include")));
};

export const copyIndexNowKey = () => {
  return gulp.src(paths.indexNowKey).pipe(gulp.dest(paths.dist));
};

// Task to watch changes for the specific files, blocks, and localization files
export const watchSpecificFiles = () => {
  gulp.watch(
    [
      ...paths.specificHtml,
      `${paths.blocks}**/*.html`,
      `${paths.i18n}**/*.json`,
    ],
    buildSpecificHtml,
  );
  gulp.watch(paths.assets.css, copyCss);
  gulp.watch(paths.assets.js, copyJs);
  gulp.watch(paths.assets.images, copyImages);
  gulp.watch(
    [
      localizedLandingTemplate,
      ...localizedLandingLocales.map(
        ({ source }) => `src/i18n/${source}/landing.json`,
      ),
    ],
    buildLocalizedLanding,
  );
  gulp.watch(localizedLandingAssets.css, copyLocalizedLandingCss);
  gulp.watch(localizedLandingAssets.js, copyLocalizedLandingJs);
};

// Task to create a site map from the html files in the dist directory,
// excluding thank-you pages, redirect stubs and non-final URLs
export const createSiteMap = () => {
  return gulp
    .src(
      [
        "dist/tdr-app-v2-en/*.html",

        // Thank-you / confirmation pages (also add noindex in their <head>)
        "!dist/tdr-app-v2-en/contact-confirmation.html",
        "!dist/tdr-app-v2-en/duty-refund-questionnaire-completed.html",
        "!dist/tdr-app-v2-en/make-an-appointment-confirmation.html",

        // Redirect stubs and pages being redirected
        "!dist/tdr-app-v2-en/TDR-Duty-Drawback-in-Europe.html",
        "!dist/tdr-app-v2-en/TDR-Duty-Free-Returns-to-Europe.html",
        "!dist/tdr-app-v2-en/what-is-the-first-sale-rule-in-us-customs.html",
        "!dist/tdr-app-v2-en/TDR-EU-Drawback-Process.html",
        "!dist/tdr-app-v2-en/get-started-with-US-Duty-Drawback.html",
        "!dist/tdr-app-v2-en/self-filling-us-duty-drawback-the-smart-cost-effective-solution.html",
        "!dist/tdr-app-v2-en/us-customs-brokers-ready-software-solution.html",
        "!dist/tdr-app-v2-en/TDR-US-ancillary-services.html",
        "!dist/tdr-app-v2-en/TDR-US-Drawback-Process.html",
        "!dist/tdr-app-v2-en/TDR-US-Role-Breakdown.html",
        "!dist/tdr-app-v2-en/TDR-Duty-Free-Returns-to-the-US.html",

        // Technical pages
        "!dist/tdr-app-v2-en/404.html",
      ],
      {
        read: false,
      },
    )
    .pipe(
      sitemap({
        siteUrl: "https://tradedutyrefund.com",
      }),
    )
    .pipe(gulp.dest(paths.dist));
};

// Default task to build and watch all assets and files
export default gulp.series(
  cleandist,
  gulp.parallel(
    buildSpecificHtml,
    buildLocalizedLanding,
    copyLocalizedLandingCss,
    copyLocalizedLandingJs,
    copyCss,
    copyJs,
    copyImages,
    copyInclude,
    copyIndexNowKey,
  ),
  createSiteMap,
  watchSpecificFiles,
);
