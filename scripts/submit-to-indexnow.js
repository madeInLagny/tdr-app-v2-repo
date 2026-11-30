"use strict";

const fs = require("node:fs/promises");
const path = require("node:path");

const SITE_ORIGIN = "https://tradedutyrefund.com";
const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
const KEY_FILE_PATTERN = /^([a-f0-9]{32})\.txt$/;

function getUrls(args) {
  if (args.length === 0) {
    throw new Error(
      "Provide one or more full HTTPS page URLs. Run with --help for usage.",
    );
  }
  if (args.includes("--help")) {
    return null;
  }
  if (args.length > 10000) {
    throw new Error("IndexNow accepts at most 10,000 URLs per request.");
  }

  const urls = args.map((value) => {
    let url;
    try {
      url = new URL(value);
    } catch {
      throw new Error(`Invalid URL: ${value}`);
    }

    if (
      url.protocol !== "https:" ||
      url.origin !== SITE_ORIGIN ||
      url.username ||
      url.password ||
      url.hash
    ) {
      throw new Error(
        `URL must be an HTTPS page on ${SITE_ORIGIN} without credentials or a fragment: ${value}`,
      );
    }

    return url.href;
  });

  return [...new Set(urls)];
}

async function getKey(rootDir) {
  const files = await fs.readdir(rootDir);
  const keyFiles = files
    .map((file) => ({ file, match: file.match(KEY_FILE_PATTERN) }))
    .filter(({ match }) => match);

  if (keyFiles.length !== 1) {
    throw new Error(
      `Expected exactly one 32-character IndexNow key file in ${rootDir}; found ${keyFiles.length}.`,
    );
  }

  const { file, match } = keyFiles[0];
  const key = match[1];
  const contents = (await fs.readFile(path.join(rootDir, file), "utf8")).trim();
  if (contents !== key) {
    throw new Error(`IndexNow key file ${file} must contain its filename key.`);
  }

  return key;
}

async function submitUrls(urls) {
  const rootDir = path.resolve(__dirname, "..");
  const key = await getKey(rootDir);
  const response = await fetch(INDEXNOW_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: new URL(SITE_ORIGIN).host,
      key,
      keyLocation: `${SITE_ORIGIN}/${key}.txt`,
      urlList: urls,
    }),
    signal: AbortSignal.timeout(15000),
  });

  if (!response.ok) {
    const responseBody = await response.text();
    throw new Error(
      `IndexNow returned HTTP ${response.status}${responseBody ? `: ${responseBody}` : ""}.`,
    );
  }

  console.log(`IndexNow accepted ${urls.length} URL(s) (HTTP ${response.status}).`);
}

async function main() {
  const urls = getUrls(process.argv.slice(2));
  if (urls === null) {
    console.log(
      "Usage: npm run submit:indexnow -- <https://tradedutyrefund.com/page.html> [URL ...]",
    );
    return;
  }
  await submitUrls(urls);
}

main().catch((error) => {
  console.error(`IndexNow submission failed: ${error.message}`);
  process.exitCode = 1;
});
