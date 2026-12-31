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
    "!src/pages/eu-customs-recovery.html",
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

// Task to clean dist folder

const cleandist = () => {
  return deleteAsync([
    "dist/tdr-app-v2-en/*.html",
    "dist/tdr-app-v2-en/*.md",
    "dist/tdr-app-v2-en/css",
    "dist/tdr-app-v2-en/js",
    "dist/tdr-app-v2-en/images",
    // here we use a globbing pattern to match everything inside the `mobile` folder
    // we don't want to clean this file though so we negate the pattern
    /* "!dist/mobile/deploy.json", */
  ]);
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

const euLandingLocales = [
  { source: "tdr-app-v2-fr", destination: "fr" },
  { source: "tdr-app-v2-de", destination: "de" },
  { source: "tdr-app-v2-it", destination: "it" },
  { source: "tdr-app-v2-es", destination: "es" },
  { source: "tdr-app-v2-pl", destination: "pl" },
];
const euLandingTemplate = "src/pages/eu-customs-recovery.html";
const euLandingAssets = {
  css: "src/css/custom/eu-customs-recovery.css",
  js: "src/js/eu-customs-recovery.js",
};

const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

export const buildEuLocalizedLanding = async () => {
  const template = readFileSync(euLandingTemplate, "utf8");

  euLandingLocales.forEach(({ source, destination }) => {
    const data = JSON.parse(
      readFileSync(path.join("src", "i18n", source, "landing.json"), "utf8"),
    );
    const html = template.replace(
      /\{\{([\w.-]+)\}\}/g,
      (match, key) => {
        const value = key.split(".").reduce((current, part) => {
          if (current === undefined || current === null) return undefined;
          return current[part];
        }, data);

        if (value === undefined || value === null) {
          throw new Error(`Missing landing translation "${key}" for "${source}"`);
        }

        return escapeHtml(value);
      },
    );
    const outputDirectory = path.join("dist", destination);

    mkdirSync(outputDirectory, { recursive: true });
    writeFileSync(path.join(outputDirectory, "eu-customs-recovery.html"), html);
  });
};

export const copyEuLandingCss = async () => {
  euLandingLocales.forEach(({ destination }) => {
    const outputDirectory = path.join("dist", destination);
    mkdirSync(outputDirectory, { recursive: true });
    copyFileSync(
      euLandingAssets.css,
      path.join(outputDirectory, path.basename(euLandingAssets.css)),
    );
  });
};

export const copyEuLandingJs = async () => {
  euLandingLocales.forEach(({ destination }) => {
    const outputDirectory = path.join("dist", destination);
    mkdirSync(outputDirectory, { recursive: true });
    copyFileSync(
      euLandingAssets.js,
      path.join(outputDirectory, path.basename(euLandingAssets.js)),
    );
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
      euLandingTemplate,
      ...euLandingLocales.map(
        ({ source }) => `src/i18n/${source}/landing.json`,
      ),
    ],
    buildEuLocalizedLanding,
  );
  gulp.watch(euLandingAssets.css, copyEuLandingCss);
  gulp.watch(euLandingAssets.js, copyEuLandingJs);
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
    buildEuLocalizedLanding,
    copyEuLandingCss,
    copyEuLandingJs,
    copyCss,
    copyJs,
    copyImages,
    copyInclude,
    copyIndexNowKey,
  ),
  createSiteMap,
  watchSpecificFiles,
);
