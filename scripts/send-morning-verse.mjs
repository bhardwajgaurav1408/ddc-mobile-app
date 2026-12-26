// Sends one Gita verse to every subscribed phone each morning (run by GitHub Actions at 08:00 IST).
// Usage: node scripts/send-morning-verse.mjs            (sends; needs the two secrets below)
//        node scripts/send-morning-verse.mjs --dry-run  (prints the message, sends nothing)
// Needs: ONESIGNAL_REST_KEY (a GitHub secret, never in the repo). The App ID comes from js/config.js.
import { readFileSync } from "node:fs";
import vm from "node:vm";

const dryRun = process.argv.includes("--dry-run");

// Read the same verse list the app uses (js/gita.js runs in a browser; here it runs in an empty sandbox).
const src = readFileSync(new URL("../js/gita.js", import.meta.url), "utf8");
const sandbox = { window: {}, document: { addEventListener() {}, getElementById() { return null; } } };
vm.runInNewContext(src, sandbox);
const verses = sandbox.window.GITA_VERSES;
if (!Array.isArray(verses) || verses.length === 0) throw new Error("No verses found in js/gita.js");

// Same rule as the app: verse = day of the year (Indian date, IST) modulo the list length.
const ist = new Date(Date.now() + 5.5 * 60 * 60 * 1000);
const dayStart = Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate());
const yearStart = Date.UTC(ist.getUTCFullYear(), 0, 1);
const dayOfYear = Math.floor((dayStart - yearStart) / 86400000) + 1;
const v = verses[dayOfYear % verses.length];
const sa = v.sa.replace(/\s*\n\s*/g, " ");

const payload = {
  app_id: process.env.ONESIGNAL_APP_ID || "<ONESIGNAL_APP_ID from js/config.js>",
  included_segments: ["Subscribed Users"],
  headings: { en: `🌅 Today's verse · Gita ${v.ref}`, hi: `🌅 आज का श्लोक · गीता ${v.ref}` },
  contents: { en: `${sa}\n${v.en}`, hi: `${sa}\n${v.hi}` },
  url: "https://app.devotionalchants.in/"
};

if (dryRun) {
  console.log(JSON.stringify(payload, null, 2));
  process.exit(0);
}

// The App ID is public and lives in js/config.js; the env var can override it.
const configSrc = readFileSync(new URL("../js/config.js", import.meta.url), "utf8");
const appId = process.env.ONESIGNAL_APP_ID || (configSrc.match(/ONESIGNAL_APP_ID:\s*"([^"]+)"/) || [])[1];
const restKey = process.env.ONESIGNAL_REST_KEY;
if (!appId || !restKey) {
  console.log("Morning verse not sent: the OneSignal App ID or ONESIGNAL_REST_KEY is missing.");
  process.exit(0);
}

const res = await fetch("https://api.onesignal.com/notifications", {
  method: "POST",
  headers: { "Content-Type": "application/json", Authorization: `Key ${restKey}` },
  body: JSON.stringify({ ...payload, app_id: appId })
});
const body = await res.text();
if (!res.ok) {
  console.error(`OneSignal error ${res.status}: ${body}`);
  process.exit(1);
}
const result = JSON.parse(body);
if (!result.id || (result.errors && result.errors.length)) {
  console.error(`Not delivered for Gita ${v.ref}: ${body}`);
  process.exit(1);
}
console.log(`Sent Gita ${v.ref}: ${body}`);
