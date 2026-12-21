#!/usr/bin/env node
/**
 * Tell Bing, Yandex, Seznam and Naver (IndexNow) about every URL in the live sitemap.
 * Run after a deploy that adds or changes pages:  npm run indexnow
 * The key file public/4958b8c3e3a16bf542ca7a84cbaf3ccb.txt must be live first.
 */
const SITE = "https://boonbuyfinds.net";
const KEY = "4958b8c3e3a16bf542ca7a84cbaf3ccb";

const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).filter((u) => u.startsWith(SITE));
if (urlList.length === 0) throw new Error("sitemap has no URLs");

const keyCheck = await fetch(`${SITE}/${KEY}.txt`);
if (!keyCheck.ok || (await keyCheck.text()).trim() !== KEY) throw new Error("key file is not live yet: deploy first");

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: "boonbuyfinds.net", key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList: urlList.slice(0, 10000) }),
});
console.log(`IndexNow: ${urlList.length} URLs → HTTP ${res.status} ${res.status === 200 || res.status === 202 ? "accepted" : await res.text()}`);
