# Daily Briefing

毎朝の情報をA4一枚にまとめて印刷する、単一HTMLの静的ツールです。ビルドやサーバーは不要です。

公開URL: https://maximaworks18-source.github.io/daily-briefing/

## 主な機能

- NHK RSSから主要ニュースを取得
- Wikipediaから今日の記念日を取得
- 現在地とOpen-Meteoから天気・降水確率を取得
- 日付、ニュース、予定、To Do、振り返り、カレンダーをA4向けに整形して印刷
- ライト／ダークテーマ対応

天気の表示にはブラウザの位置情報許可が必要です。位置情報や取得データは外部へ保存しません。

日々の情報の正本はODD Design Vaultの `dashboard.md`、`tasks/active_tasks.md`、`daily/` とする。このフォルダにはUI実装だけを置く。
