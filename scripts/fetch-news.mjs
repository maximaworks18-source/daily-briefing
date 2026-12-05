// Yahoo!ニュース トピックスRSSを事前取得し、見出しだけを news.json に保存する。
// 利用条件: 内容を改変せず、出典表示と元記事へのリンクを付ける。広告は入れない。
import { writeFile } from 'node:fs/promises';

const FEED_URL = 'https://news.yahoo.co.jp/rss/topics/top-picks.xml';
const MAX_ITEMS = 8;

function decodeXml(text) {
  return text
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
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

const response = await fetch(FEED_URL, { headers: { 'user-agent': 'daily-briefing-feed-fetcher' } });
if (!response.ok) throw new Error(`RSSの取得に失敗しました: ${response.status}`);
const xml = await response.text();

const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)]
  .map(match => {
    const block = match[1];
    return {
      title: tag(block, 'title'),
      link: tag(block, 'link'),
      date: tag(block, 'pubDate')
    };
  })
  .filter(item => item.title && item.link.startsWith('https://'))
  .slice(0, MAX_ITEMS);

if (!items.length) throw new Error('見出しを取得できませんでした。');

const output = {
  source: 'Yahoo!ニュース',
  sourceLink: FEED_URL,
  updated: new Date().toISOString(),
  items
};
await writeFile(new URL('../news.json', import.meta.url), JSON.stringify(output, null, 2) + '\n');
console.log(`news.json を更新しました（${items.length}件）`);
