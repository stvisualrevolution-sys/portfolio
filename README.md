# 医療 × AI 実装事例 / Clinical AI Implementation

現役の眼科医が、自分の現場の困りごとをシステムにしてきた実装事例の一覧ページ。

- 公開URL: https://stvisualrevolution-sys.github.io/portfolio/
- 進捗ダッシュボード: https://stvisualrevolution-sys.github.io/portfolio/progress.html
- 仕事のご相談: https://stvisualrevolution-sys.github.io/portfolio/contact.html
- YouTube動画の自動運用のデモ: https://stvisualrevolution-sys.github.io/portfolio/youtube-auto.html
  （架空のチャンネルで動く見本。YouTube にも AI にもつながらない。相談フォームの受け口は `contact.html` と同じ URL）
- `index.html`（一覧）、`progress.html`（ガントチャート）、`contact.html`（依頼フォーム）。
  ビルド不要、外部依存なし。
- `ogp.png` はSNSカード用の画像（1200x630）。
- `apps-script/` は問い合わせフォームの受け口（Google Apps Script）。
  GitHub Pages は静的ホスティングでサーバー処理が動かないため、ここだけ外に置いている。
  セットアップ手順は `apps-script/README.md`。

## 掲載方針

医療・臨床に関わるプロジェクトについては、導入先の医療機関名・患者データ・
契約に関する情報を一切掲載していない。技術構成と、何を解決するものかのみ記載する。

この方針は変更しないこと。追記・更新する際も同様に扱う。
