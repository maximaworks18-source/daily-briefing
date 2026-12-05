# 朝のブリーフィング

予定、To Do、振り返り、カレンダーをA4一枚にまとめた、ODD Designの印刷用ツールです。

[朝のブリーフィングを開く](https://maximaworks18-source.github.io/daily-briefing/)

登録不要・無料です。「A4で印刷する」を押すと、印刷やPDF保存ができます。ローカルでは `index.html` をブラウザで開いて使えます。

## データと出典

- 「ニュースの配信元を設定」から、HTTPSのRSS・Atom URLを最大5件登録できます。ブラウザから配信元へ直接取得します。CORSで取得できない場合は、保存済みのRSS・Atomファイルを読み込めます。
- URL設定はブラウザに保存します。アプリ側で見出しやファイルを収集せず、アクセス解析は設置していません。配信元のGitHub Pagesはセキュリティのためアクセス時のIPアドレスを記録します。[GitHub Pagesのデータ収集](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection)
- 初期設定は[大阪市のRSS](https://www.city.osaka.lg.jp/main/site_policy/0000000148.html)（CC BY）です。記事の見出しと出典を表示します。記念日は外部サイトへのリンクです。
- 祝日・休日は[内閣府「国民の祝日について」](https://www8.cao.go.jp/chosei/shukujitsu/gaiyou.html)から2026年・2027年分を抜粋し、休日の表示名を一部変更しています。
