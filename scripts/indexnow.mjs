// Tells Bing and the other IndexNow engines which pages exist. Runs after a production deployment.
const SITE_URL = 'https://dev-dga-hub.vercel.app';
// Public by design: the engine reads the same value at SITE_URL/KEY.txt to check the owner.
const KEY = 'e3ff401ef4867e8c68c5825c692dc6eb';

const sitemap = await (await fetch(`${SITE_URL}/sitemap.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
if (urlList.length === 0) throw new Error('The sitemap has no URLs');

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'content-type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE_URL).host, key: KEY, urlList }),
});
if (!response.ok) throw new Error(`IndexNow answered ${response.status}: ${await response.text()}`);
console.log(`Sent ${urlList.length} URLs, HTTP ${response.status}`);
