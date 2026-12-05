# 朝のブリーフィング

予定、To Do、振り返り、カレンダーをA4一枚にまとめた、ODD Designの印刷用ツールです。

[朝のブリーフィングを開く](https://maximaworks18-source.github.io/daily-briefing/)

登録不要・無料です。左側にA4用紙をプレビューし、「A4で印刷する」から印刷やPDF保存ができます。ローカルでは `index.html` をブラウザで開いて使えます。

## データと出典

- 「RSSのURL一覧・追加」からHTTPSのRSS・Atom URLを保存できます。プリセットと保存済みRSSから同時に最大5件を選択できます。ブラウザから配信元へ直接取得します。CORSで取得できない場合は、保存済みのRSS・Atomファイルを読み込めます。
- URLリストと前回選んだ配信元はブラウザに保存します。アプリ側で見出しやファイルを収集せず、アクセス解析は設置していません。配信元のGitHub Pagesはセキュリティのためアクセス時のIPアドレスを記録します。[GitHub Pagesのデータ収集](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection)
- 初期設定は[Wikimedia Analytics API](https://doc.wikimedia.org/generated-data-platform/aqs/analytics-api/)の日本語版Wikipedia閲覧データです。直近の集計日の記事名・閲覧数を表示します。天気と地震・火山は[気象庁の公開Atomフィード](https://xml.kishou.go.jp/xmlpull)から選べます。
- 祝日・休日は[内閣府「国民の祝日について」](https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html)から2026年・2027年分を抜粋し、休日の表示名を一部変更しています。
