// 複数のRSS/Atomを事前取得し、見出しだけを news.json に配信元ごとに保存する。
// 利用条件: 内容を改変せず、出典表示と元記事へのリンクを付ける。広告は入れない。
import { writeFile } from 'node:fs/promises';

const FEEDS = [
  { key: 'yahoo', source: 'Yahoo!ニュース', url: 'https://news.yahoo.co.jp/rss/topics/top-picks.xml', max: 8 },
  { key: 'hatena', source: 'はてなブックマーク', url: 'https://b.hatena.ne.jp/hotentry.rss', max: 6 },
  { key: 'zenn', source: 'Zenn', url: 'https://zenn.dev/feed', max: 6 },
  { key: 'qiita', source: 'Qiita', url: 'https://qiita.com/popular-items/feed.atom', max: 6 }
];

function decodeXml(text) {
  return text
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(parseInt(dec, 10)))
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, '&')
    .trim();
}

function tag(block, name) {
  const match = block.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
  return match ? decodeXml(match[1]) : '';
}

function parseItems(xml, max) {
  const blocks = [...xml.matchAll(/<item(?:\s[^>]*)?>([\s\S]*?)<\/item>/g), ...xml.matchAll(/<entry(?:\s[^>]*)?>([\s\S]*?)<\/entry>/g)]
    .map(match => match[1]);
  return blocks.map(block => {
    const atomLink = block.match(/<link[^>]*rel="alternate"[^>]*href="([^"]+)"/) || block.match(/<link[^>]*href="([^"]+)"/);
    const description = (tag(block, 'description') || tag(block, 'summary') || tag(block, 'content'))
      .replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 200);
    return {
      title: tag(block, 'title'),
      link: tag(block, 'link') || (atomLink ? decodeXml(atomLink[1]) : ''),
      date: tag(block, 'pubDate') || tag(block, 'published') || tag(block, 'updated') || tag(block, 'date'),
      ...(description ? { description } : {})
    };
  }).filter(item => item.title && item.link.startsWith('https://')).slice(0, max);
}

const sources = {};
let firstError;
for (const feed of FEEDS) {
  try {
    const response = await fetch(feed.url, { headers: { 'user-agent': 'daily-briefing-feed-fetcher' } });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const items = parseItems(await response.text(), feed.max);
    if (!items.length) throw new Error('見出しを取得できませんでした。');
    sources[feed.key] = { source: feed.source, sourceLink: feed.url, items };
    console.log(`${feed.source}: ${items.length}件`);
  } catch (error) {
    firstError ??= error;
    console.error(`${feed.source} の取得に失敗しました: ${error.message}`);
  }
}
if (!Object.keys(sources).length) throw firstError ?? new Error('すべての配信元の取得に失敗しました。');

const output = {
  updated: new Date().toISOString(),
  // 互換用に Yahoo!ニュース を先頭にも置く
  source: sources.yahoo?.source,
  sourceLink: sources.yahoo?.sourceLink,
  items: sources.yahoo?.items ?? [],
  sources
};
await writeFile(new URL('../news.json', import.meta.url), JSON.stringify(output, null, 2) + '\n');
console.log('news.json を更新しました');
