# Tao Katahira — Portfolio

3Dアニメーター Tao Katahira のポートフォリオサイト。素の HTML / CSS / JS 製、ビルド不要。

## 構成

```
portfolio/
├── index.html          トップページ（ヒーロー / カテゴリー / プロフィール / 連絡先）
├── work.html           カテゴリー別の動画一覧（?cat=character などで切り替え）
├── css/style.css
├── js/
│   ├── data.js         ← 内容はすべてここで管理
│   └── main.js
├── images/             サムネイル・プロフィール写真
└── media/
    └── video/reel.mp4  ヒーローのデモリール（無音ループ）
```

ヒーローはポスター画像を使いません。読み込み中は黒地に名前だけが表示され、
再生可能になった時点で映像がフェードインします。

## 差し替えるもの

`js/data.js` を編集すれば、HTML を触らずに内容を変更できます。

必要な画像・動画:

| パス | 内容 | 目安 |
|---|---|---|
| `media/video/reel.mp4` | ヒーローのデモリール | **10MB 以下推奨**、15〜30秒、無音、H.264 |
| `images/profile.jpg` | プロフィール写真 | 縦長 4:5 |
| `images/thumb-*.jpg` | カテゴリーのサムネイル | 4:3、6枚 |

未配置の間はグラデーションのカラー面が表示されるので、そのままでもレイアウトは確認できます。

個別動画は YouTube / Vimeo に上げて、`js/data.js` の `id` に**動画IDだけ**を入れてください。
サムネイルは YouTube なら自動取得、Vimeo は `thumb` で画像を指定します。

## ローカル確認

`file://` で開くと一部が動かないので、簡易サーバーを使ってください。

```
python -m http.server 8000
```

→ http://localhost:8000

## 公開（GitHub Pages / プロジェクトサイト）

```
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<ユーザー名>/portfolio.git
git push -u origin main
```

リポジトリの **Settings → Pages → Source: Deploy from a branch → main / (root)**

公開URL: `https://<ユーザー名>.github.io/portfolio/`

パスはすべて相対指定なので、リポジトリ名を変えてもそのまま動きます。

## 注意

- 1ファイル **100MB** を超えると push できません。デモリールは圧縮してください。
- Git LFS は GitHub Pages で配信されません。使わないでください。
