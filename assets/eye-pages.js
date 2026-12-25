/* 目の説明ページの一覧（eye/index.html のカード）を読み取り、種類に分ける。
   トップページ・記事・目のはなし の3つが、ここを共通で使う。

   カードは毎晩の自動の作業が eye/index.html に足していく。新しいページの種類は、題名の言葉（words）で
   自動で決まる。ちがう種類に入ったときだけ、下の PICK に「短い名前: 種類」を1行足す。
   分け方は、種類別の一覧 https://eye-patient-guide.vercel.app/ とそろえてある。 */
(function () {
  var CATS = [
    { id: 'surface',  name: '黒目・白目と目の表面', words: ['ドライアイ', '結膜', '角膜', '翼状片', 'コンタクト'] },
    { id: 'lids',     name: 'まぶた・涙・目のまわり', words: ['まぶた', '眼瞼', 'マイボーム', 'ものもらい', '麦粒腫', '霰粒腫', '涙', '甲状腺', '眼窩'] },
    { id: 'glaucoma', name: '緑内障', words: ['緑内障'] },
    { id: 'retina',   name: '目の奥（網膜など）', words: ['網膜', '黄斑', '硝子体', '抗VEGF', 'ぶどう膜', '飛蚊', '視神経'] },
    { id: 'child',    name: '子どもの目と近視', words: ['子ども', '弱視', '斜視', '近視'] },
    { id: 'vision',   name: '見え方の変化と目の疲れ', words: ['老眼', '老視', '白内障', '眼精疲労', '疲れ'] },
    { id: 'exam',     name: '検査を受けるとき', words: ['検査'] },
    { id: 'other',    name: 'そのほか', words: [] }
  ];
  var PICK = {
    'hyperopia': 'child',
    'astigmatism': 'child',
    'color-vision': 'exam',
    'naion': 'retina'
  };

  // このサイトの中に置いたページ（…/portfolio/eye/naion/ など）は、フォルダの名前を短い名前として使う
  function slug(url) {
    var own = (url || '').match(/\/portfolio\/eye\/([a-z-]+)\//);
    if (own) return own[1];
    return (url || '').replace(/^https?:\/\//, '').split('/')[0].replace(/(-patient-guide)?\.vercel\.app$/, '');
  }
  function classify(title, url) {
    var s = slug(url);
    if (Object.prototype.hasOwnProperty.call(PICK, s)) return PICK[s];
    for (var i = 0; i < CATS.length; i++) {
      for (var j = 0; j < CATS[i].words.length; j++) if (title.indexOf(CATS[i].words[j]) !== -1) return CATS[i].id;
    }
    return 'other';
  }
  // 「緑内障の手術（りょくないしょうのしゅじゅつ）」→ 名前と、よみがな。途中のよみがなは、名前だけを出す所では省く
  function split(title) {
    var m = title.match(/^(.+?)（([ぁ-ゖァ-ヺー・、]+)）$/);
    return m ? { name: m[1], kana: m[2] } : { name: title.replace(/（[ぁ-ゖー・、]+）/g, ''), kana: '' };
  }
  function read(doc) {
    return Array.prototype.map.call(doc.querySelectorAll('.eye-card'), function (el) {
      var title = el.querySelector('h3').textContent.trim();
      var url = el.querySelector('a[href]').getAttribute('href');
      var t = split(title);
      return { el: el, title: title, name: t.name, kana: t.kana, url: url, cat: classify(title, url),
               date: el.querySelector('.date').textContent.trim(), text: el.querySelector('p').textContent.trim() };
    });
  }
  function load(url) {
    return fetch(url).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.text();
    }).then(function (h) {
      var list = read(new DOMParser().parseFromString(h, 'text/html'));
      if (!list.length) throw new Error('カードが見つかりません');
      return list;
    });
  }
  window.EyePages = { cats: CATS, read: read, load: load, split: split, classify: classify };
})();
