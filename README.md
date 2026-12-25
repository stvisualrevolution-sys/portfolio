# 医療 × AI 実装事例 / Clinical AI Implementation

現役の眼科医が、自分の現場の困りごとをシステムにしてきた実装事例の一覧ページ。

- 公開URL: https://stvisualrevolution-sys.github.io/portfolio/
- 進捗ダッシュボード: https://stvisualrevolution-sys.github.io/portfolio/progress.html
- 仕事のご相談: https://stvisualrevolution-sys.github.io/portfolio/contact.html
- YouTube動画の自動運用のデモ: https://stvisualrevolution-sys.github.io/portfolio/youtube-auto.html
  （架空のチャンネルで動く見本。YouTube にも AI にもつながらない。相談フォームの受け口は `contact.html` と同じ URL）
- `index.html`（一覧）、`progress.html`（ガントチャート）、`contact.html`（依頼フォーム）。
  ビルド不要、外部依存なし。
- `index.html` は、視力検査のランドルト環をもとにした組み（2026-12-25 に作り直し）。
  環ひとつが作ったもの1件で、冒頭の図と一覧横のレンズは、一覧（`<details class="entry">`）から
  script が自動で作る。1件増やすときの手順は、`index.html` の一覧のすぐ上のコメントに書いてある。
- `assets/top/` はトップページの画面写真（.webp）。すでに公開しているサイト・デモ・App Store の画面だけを使う。
  `kartepaste.webp` は画面写真ではなく、S・O・A・P の文字の絵。
- `eye/index.html`（目のはなし）のカードが、患者さん向けの目の説明ページの一覧のもと。毎晩の自動の作業がカードを足す。
  トップと記事のページは、開いたときに `assets/eye-pages.js` でこの一覧を読み、本数・種類・名前をそろえる。
- `ogp.png` はSNSカード用の画像（1200x630）。件数は入れていない（増えるたびに古くなるため）。
- `apps-script/` は問い合わせフォームの受け口（Google Apps Script）。
  GitHub Pages は静的ホスティングでサーバー処理が動かないため、ここだけ外に置いている。
  セットアップ手順は `apps-script/README.md`。

## 掲載方針

医療・臨床に関わるプロジェクトについては、導入先の医療機関名・患者データ・
契約に関する情報を一切掲載していない。技術構成と、何を解決するものかのみ記載する。

この方針は変更しないこと。追記・更新する際も同様に扱う。
