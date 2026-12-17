import puppeteer from "puppeteer-core";
import fs from "fs";
import { readJson, writeJson, ScanRecord, ScanResult } from "./store";
let AXE = "";
function axeSource() { if (!AXE) AXE = fs.readFileSync(require("path").join(process.cwd(), "node_modules/axe-core/axe.min.js"), "utf8"); return AXE; }
const EXEC = process.env.CHROME_PATH || "/usr/bin/google-chrome";
// One scan at a time on the VPS (RAM): a promise chain serializes them.
let chain: Promise<void> = Promise.resolve();
export function enqueueScan(rec: ScanRecord) {
  chain = chain.then(() => runScan(rec.id, rec.url, rec.locale)).catch(() => {});
}
export function validUrl(u: string): string | null {
  try {
    const x = new URL(u);
    if (!/^https?:$/.test(x.protocol)) return null;
    if (!x.hostname.includes(".") || x.hostname.length > 200) return null;
    return x.toString();
  } catch { return null; }
}
// descriptions et pistes de correction axe-core dans la langue du visiteur (fichiers livres avec axe-core : de fr nl it es sv)
function axeLocale(locale?: string): any | null {
  if (!locale || locale === "en" || !/^(de|fr|nl|it|es|sv)$/.test(locale)) return null;
  try { return JSON.parse(fs.readFileSync(require("path").join(process.cwd(), "node_modules/axe-core/locales/" + locale + ".json"), "utf8")); } catch { return null; }
}
async function runScan(id: string, url: string, locale?: string) {
  const rec = readJson<Record<string, ScanRecord>>("scans.json", {})[id];
  if (!rec) return;
  const all = readJson<Record<string, ScanRecord>>("scans.json", {});
  all[id] = { ...rec, status: "running" }; writeJson("scans.json", all);
  let browser;
  try {
    browser = await puppeteer.launch({
      executablePath: EXEC, headless: true,
      args: ["--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu", "--mute-audio"],
    });
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 900 });
    // une CSP stricte (sans unsafe-inline) bloque le script axe injecte : window.axe vide, scan perdu
    await page.setBypassCSP(true);
    // networkidle2 n est jamais atteint sur les sites a connexions persistantes (chat, analytics en continu) :
    // eskimoz.fr et zalando.de tombaient en "Navigation timeout of 45000 ms" (08/12). On attend domcontentloaded (load pend aussi sur eskimoz.fr) puis un repos reseau borne.
    const resp = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
    await page.waitForNetworkIdle({ idleTime: 800, timeout: 12000 }).catch(() => {});
    const httpStatus = resp ? resp.status() : 0;
    const probe = await page.evaluate(() => ({ title: document.title || "",
      wordpress: !!document.querySelector('meta[name="generator"][content^="WordPress"], link[href*="/wp-content/"], script[src*="/wp-content/"], script[src*="/wp-includes/"]'),
      els: document.querySelectorAll("*").length, links: document.querySelectorAll("a[href]").length,
      // texte reel d une page minimale (titre + paragraphe) : example.com ou une page d accueil d une PME tient en 22 elements
      content: Array.from(document.querySelectorAll("h1,h2,p,li")).map((e) => ((e as HTMLElement).innerText || "").trim()).join(" ").length }));
    const blockedTitle = /just a moment|attention required|access denied|acc[eè]s (bloqu|refus)|captcha|are you a robot|maintenance|invalid url|request blocked|forbidden|pardon our interruption|checking your browser|verify(ing)? you are (a )?human|security check|access to this page has been denied|one moment, please/i;
    if (httpStatus >= 400 || blockedTitle.test(probe.title) || (probe.els < 80 && probe.links < 4 && probe.content < 60)) {
      throw new Error(`Blocked: the site served a bot-protection or error page instead of its content (HTTP ${httpStatus}, title "${probe.title.slice(0, 60)}", ${probe.els} elements). No result was produced and nothing can be charged. Allow our scanner in your firewall or scan a page that is not behind bot protection.`);
    }
    // axe-core est un module UMD : une page qui charge RequireJS (define.amd) le capte et window.axe reste vide
    // ("Cannot read properties of undefined (reading 'run')" sur decathlon.fr, thomann.de le 07/12) : on masque define/module/exports
    await page.addScriptTag({ content: "(function(define, module, exports){" + axeSource() + "\n}).call(window, undefined, undefined, undefined);" });
    const loc = axeLocale(locale);
    const raw = await page.evaluate(async (loc: any) => {
      const w = window as any;
      if (loc) { try { w.axe.configure({ locale: loc }); } catch {} }
      const base = { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] } };
      try {
        const with22 = { runOnly: { type: "tag", values: [...base.runOnly.values, "wcag22aa"] } };
        return await w.axe.run(document, with22);
      } catch { return await w.axe.run(document, base); }
    }, loc);
    const counts: Record<string, number> = {};
    const violations = (raw.violations as any[]).map((v) => {
      counts[v.impact] = (counts[v.impact] || 0) + 1;
      return { id: v.id, impact: v.impact, description: v.description, helpUrl: v.helpUrl,
        nodes: v.nodes.length, targets: v.nodes.slice(0, 25).map((n: any) => (n.target || []).join(" ")),
        fixes: v.nodes.slice(0, 25).map((n: any) => String(n.failureSummary || "").split("\n").slice(0, 3).join(" ").slice(0, 300)),
        html: v.nodes.slice(0, 25).map((n: any) => String(n.html || "").slice(0, 200)) };
    });
    const result: ScanResult = {
      url, scannedAt: new Date().toISOString(), tool: "axe-core " + (((raw as any).testEngine && (raw as any).testEngine.version) || "4.14"),
      wcag: "WCAG 2.2 (2.1 A/AA tags + 2.2 AA where supported)",
      counts, totalViolations: violations.length, violations,
      wordpress: probe.wordpress,
    };
    const done = readJson<Record<string, ScanRecord>>("scans.json", {});
    done[id] = { ...rec, status: "done", finishedAt: result.scannedAt, result };
    writeJson("scans.json", done);
  } catch (e: any) {
    const done = readJson<Record<string, ScanRecord>>("scans.json", {});
    done[id] = { ...rec, status: "error", finishedAt: new Date().toISOString(), error: String(e && (e.stack || e.message) || e).slice(0, 400) };
    writeJson("scans.json", done);
  } finally { try { await browser?.close(); } catch {} }
}
