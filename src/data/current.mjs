// Official facts checked at the timestamp below. No actual results or final odds.
// number is a temporary display ID in alphabetical order, NOT a horse number.
const checkedAt = '2026-10-29T11:35:00+09:00';
const registered = [
  ['エルトンバローズ',58,111],
  ['クロワデュノール',58,122],
  ['コスモキュランダ',58,118],
  ['サクラファレル',58,112],
  ['シェイクユアハート',58,117],
  ['シャンパンカラー',58,113],
  ['ジュンブロッサム',58,107],
  ['ジョバンニ',58,116],
  ['セイウンハーデス',58,116],
  ['タガノデュード',58,117],
  ['ダノンデサイル',58,118],
  ['ネブラディスク',58,null],
  ['ホウオウビスケッツ',58,114],
  ['マスカレードボール',58,122],
  ['リアライズシリウス',56,117],
  ['レガレイラ',56,104],
  ['レディネス',58,112]
];

// Published ratings are separate from the editable running-style hypotheses.
const jcCheckedAt = '2026-11-28T22:15:00+09:00';
const jcEntries = [
  [1, 1, 'ヘデントール', 'T.マーカンド', 58, 114, 'closer'],
  [2, 1, 'コスモキュランダ', '丹内祐次', 58, 118, 'stalker'],
  [3, 2, 'メイショウタバル', '武豊', 58, 123, 'leader'],
  [4, 2, 'クロワデュノール', 'C.デムーロ', 58, 122, 'stalker'],
  [5, 3, 'シェイクユアハート', '古川吉洋', 58, 117, 'neutral'],
  [6, 3, 'マスカレードボール', 'C.ルメール', 58, 122, 'middle'],
  [7, 4, 'ファイアンクランツ', 'J.モレイラ', 58, 110, 'neutral'],
  [8, 4, 'オンブズマン', 'W.ビュイック', 58, 131, 'neutral'],
  [9, 5, 'カランダガン', 'M.バルザローナ', 58, 124, 'middle'],
  [10, 5, 'ミニーホーク', 'R.ムーア', 56, 121, 'neutral'],
  [11, 6, 'ヴェルテンベルク', '横山典弘', 58, 116, 'neutral'],
  [12, 6, 'テアオ', 'L.トーレス', 58, 120, 'closer'],
  [13, 7, 'アーバンシック', 'A.プーシャン', 58, null, 'neutral'],
  [14, 7, 'タガノデュード', 'M.デムーロ', 58, 117, 'neutral'],
  [15, 7, 'エキサイトバイオ', '荻野極', 58, null, 'neutral'],
  [16, 8, 'ダノンデサイル', '戸崎圭太', 58, 124, 'middle'],
  [17, 8, 'ゴリアット', 'C.スミヨン', 58, 120, 'neutral'],
  [18, 8, 'エシカルダイヤモンド', '坂井瑠星', 58, 113, 'middle']
];
const japanCup2026 = {
  id: 'japan-cup-2026', name: 'ジャパンカップ', grade: 'GⅠ',
  date: '2026-11-29', venue: '東京', distance: 2400, direction: 'left', surface: '芝',
  officialGoing: null, ratingAsOf: '2026-11-23', checkedAt: jcCheckedAt,
  mode: 'upcoming', entryStatus: 'declared', numberStatus: 'official', verified: true,
  sources: [
    { label: 'JRA・第46回ジャパンカップ 出馬表', url: 'https://www.jra.go.jp/JRADB/accessD.html?CNAME=pw01dde0105202605081220261129%2F3D', kind: 'card' },
    { label: 'JRA-VAN・確定枠順（JRA発表）', url: 'https://app.jra-van.jp/PCWeb/Article0003.do?arg1=A002&id=2611260005&service=web', kind: 'card' },
    { label: 'JRA・2026年11月23日 プレレーティング', url: 'https://www.jra.go.jp/datafile/ranking/g1/2026/jc.html', kind: 'prerace' },
    { label: 'JRA・出走馬情報（脚質仮説の参考）', url: 'https://www.jra.go.jp/keiba/g1/jc/horse.html', kind: 'reference' },
    { label: 'JRA・11月28日時点の取消・変更情報', url: 'https://www.jra.go.jp/news/202611/112803.html', kind: 'card' }
  ],
  horses: jcEntries.map(([number, frame, name, jockey, weight, rating, style]) => ({
    number, frame, name, jockey, weight, rating, style, priorRating: null, courseFit: 0, wetFit: 0, jockeyFit: 0
  }))
};

export const CURRENT_CATALOG = {
  schemaVersion: 1, checkedAt: jcCheckedAt,
  races: [{
    id: 'tenno-sho-autumn-2026', name: '天皇賞（秋）', grade: 'GⅠ',
    date: '2026-11-01', venue: '東京', distance: 2000, direction: 'left', surface: '芝',
    officialGoing: null, ratingAsOf: '2026-10-26', checkedAt,
    mode: 'upcoming', entryStatus: 'registered', numberStatus: 'temporary', verified: true,
    sources: [
      {label:'JRA・天皇賞（秋） 出馬表（確認時は公開前）',url:'https://www.jra.go.jp/keiba/g1/akiten/syutsuba.html',kind:'card'},
      {label:'JRA・2026年10月26日 プレレーティング / 登録17頭',url:'https://www.jra.go.jp/datafile/ranking/g1/2026/akiten.html',kind:'prerace'},
      {label:'JRA・天皇賞（秋） レース条件',url:'https://www.jra.go.jp/keiba/g1/akiten.html',kind:'schedule'}
    ],
    horses: registered.map(([name,weight,rating],index)=>({
      number:index+1,frame:null,name,jockey:'未確認',weight,rating,priorRating:null,
      style:'neutral',courseFit:0,wetFit:0,jockeyFit:0
    }))
  }, japanCup2026],
  schedule: [
    {id:'tenno-sho-autumn-2026',name:'天皇賞（秋）',date:'2026-11-01',venue:'東京',distance:2000,url:'https://www.jra.go.jp/keiba/g1/akiten.html'},
    {id:'queen-elizabeth-2026',name:'エリザベス女王杯',date:'2026-11-15',venue:'京都',distance:2200,url:'https://www.jra.go.jp/keiba/tokubetsu/'},
    {id:'mile-championship-2026',name:'マイルチャンピオンシップ',date:'2026-11-22',venue:'京都',distance:1600,url:'https://www.jra.go.jp/keiba/tokubetsu/'},
    {id:'japan-cup-2026',name:'ジャパンカップ',date:'2026-11-29',venue:'東京',distance:2400,postTime:'15:40',url:'https://www.jra.go.jp/keiba/g1/jc.html'}
  ]
};
