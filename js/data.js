/* ===========================================================
   サイトの中身はすべてこのファイルで管理します。
   HTML を触らずに、ここを書き換えるだけで内容を差し替えられます。
   =========================================================== */

const SITE = {
  name: 'Tao Katahira',
  role: '3D Animator',
  tagline: 'Bringing characters to life, frame by frame.',

  // ヒーローのデモリール（自前ホスト・無音ループ）
  // 読み込み前は黒地に文字だけが表示され、再生可能になるとフェードインします
  reel: {
    src: 'media/video/reel.mp4',
  },

  profile: {
    photo: 'images/profile.jpg',
    // 1要素 = 1段落
    body: [
      'はじめまして、3Dアニメーターの片平タオです。キャラクターアニメーションを軸に、映画、ゲーム、YouTubeなど幅広いプロジェクトに携わってきました。',
      'リアリティーのある動きとキャラクターの内面がにじむ芝居を大切にしています。Mayaをメインに、モーションキャプチャのクリーンアップから0からの手付けまで対応します。',
      '現在フリーランスとして活動中です。お仕事のご相談はお気軽にご連絡ください。',
    ],
    // 好きなだけ増減できます
    skills: ['Maya', 'Blender', 'Unreal Engine', 'MotionBuilder', 'Character Acting', 'Creature Animation'],
  },

  contact: {
    email: 'mail@shibanim.com',
    phone: '080-2108-3816',
    // SNSリンクは非表示。必要になったら
    // { label: 'ArtStation', url: 'https://...' } の形で追加すれば自動で表示されます
    socials: [],
  },
};

/* -----------------------------------------------------------
   カテゴリー（トップページのグリッド = 3列 x 2段 = 6件）

   videos の platform は 3種類。カテゴリー内で混在させても構いません。

   1) 'local'  … このリポジトリに直接置いた mp4 を再生する
      { title: '作品名', platform: 'local',
        src:   'media/video/works/sample.mp4',
        thumb: 'images/works/sample.jpg',
        note:  '補足（省略可）' }
      ※ thumb は必須です（自動生成されません）

   2) 'youtube'
      https://www.youtube.com/watch?v=XXXXXXXXXXX -> id: 'XXXXXXXXXXX'
      { title: '作品名', platform: 'youtube', id: 'XXXXXXXXXXX', note: '' }
      ※ thumb を省略すると YouTube から自動取得します

   3) 'vimeo'
      https://vimeo.com/123456789 -> id: '123456789'
      { title: '作品名', platform: 'vimeo', id: '123456789',
        thumb: 'images/works/sample.jpg', note: '' }
      ※ thumb は必須です
   ----------------------------------------------------------- */

const CATEGORIES = [
  {
    id: 'films',
    title: 'Films',
    desc: '映画・短編映像作品',
    thumb: 'images/thumb-films.jpg',
    accent: '#FF4D6D',
    videos: [
      { title: 'しん次元! クレヨンしんちゃん THE MOVIE 超能力大決戦 〜とべとべ手巻き寿司〜',
        platform: 'local',
        src:   'media/video/works/works-films-cs-01.mp4',
        thumb: 'images/works/works-films-cs-01.jpg',
        note:  'Cut 01 ／ レイアウトとアニメーションを担当' },
      { title: 'しん次元! クレヨンしんちゃん THE MOVIE 超能力大決戦 〜とべとべ手巻き寿司〜',
        platform: 'local',
        src:   'media/video/works/works-films-cs-02.mp4',
        thumb: 'images/works/works-films-cs-02.jpg',
        note:  'Cut 02 ／ レイアウトとアニメーションを担当' },
      { title: 'しん次元! クレヨンしんちゃん THE MOVIE 超能力大決戦 〜とべとべ手巻き寿司〜',
        platform: 'local',
        src:   'media/video/works/works-films-cs-03.mp4',
        thumb: 'images/works/works-films-cs-03.jpg',
        note:  'Cut 03 ／ レイアウトとアニメーションを担当' },
      { title: 'STAND BY ME ドラえもん 2',
        platform: 'local',
        src:   'media/video/works/works-films-dora-01.mp4',
        thumb: 'images/works/works-films-dora-01.jpg',
        note:  'Cut 01 ／ レイアウトとアニメーションを担当' },
      { title: 'STAND BY ME ドラえもん 2',
        platform: 'local',
        src:   'media/video/works/works-films-dora-02.mp4',
        thumb: 'images/works/works-films-dora-02.jpg',
        note:  'Cut 02 ／ レイアウトとアニメーションを担当' },
    ],
  },
  {
    id: 'youtube',
    title: 'YouTube',
    desc: 'YouTube向け映像',
    thumb: 'images/thumb-youtube.jpg',
    accent: '#4CC9F0',
    // thumb 未指定のため YouTube から自動取得します
    videos: [
      { title: 'ファイアーエムブレム ヒーローズ',
        platform: 'youtube',
        id:   'TUOOG0mKXLE',
        note: 'PV 01 ／ プリビズ、レイアウト、アニメーションを担当' },
      { title: 'ファイアーエムブレム ヒーローズ',
        platform: 'youtube',
        id:   '2LlkBQDez78',
        note: 'PV 02 ／ プリビズ、レイアウト、アニメーションを担当' },
      { title: 'ファイアーエムブレム ヒーローズ',
        platform: 'youtube',
        id:   'ba2rP5TkTJ0',
        note: 'PV 03 ／ プリビズ、レイアウト、アニメーションを担当' },
    ],
  },
  {
    id: 'game-cinematics',
    title: 'Game Cinematics',
    desc: 'ゲームのカットシーン',
    thumb: 'images/thumb-game-cinematics.jpg',
    accent: '#FFB703',
    videos: [
      { title: 'エースコンバット8',
        platform: 'youtube',
        id:   'cW6zBuO7sb4',
        note: 'プリビズからアニメーションまでを担当 ／ 未発売作品のため、担当カットに代えて公式トレイラーを掲載しています' },
    ],
  },
  {
    id: 'anime',
    title: 'Anime',
    desc: 'アニメーション作品',
    thumb: 'images/thumb-anime.jpg',
    accent: '#8338EC',
    videos: [
      { title: '劇場版 IDOL舞SHOW',
        platform: 'youtube',
        id:   'yHykzX8UoIM',
        note: 'レイアウト、モーションキャプチャのクリーンアップ、アニメーション調整を担当 ／ 本編映像に代えて公式トレイラーを掲載しています' },
    ],
  },
  {
    id: 'exhibitions',
    title: 'Exhibitions',
    desc: '展示・インスタレーション',
    thumb: 'images/thumb-exhibitions.jpg',
    accent: '#06D6A0',
    videos: [
      { title: 'ワンダリア横浜',
        platform: 'local',
        src:   'media/video/works/works-exhibitions-wonderia-01.mp4',
        thumb: 'images/works/works-exhibitions-wonderia-01.jpg',
        note:  'Cut 01 ／ レイアウトとアニメーションを担当' },
      { title: 'ワンダリア横浜',
        platform: 'local',
        src:   'media/video/works/works-exhibitions-wonderia-02.mp4',
        thumb: 'images/works/works-exhibitions-wonderia-02.jpg',
        note:  'Cut 02 ／ レイアウトとアニメーションを担当' },
      { title: 'ワンダリア横浜',
        platform: 'local',
        src:   'media/video/works/works-exhibitions-wonderia-03.mp4',
        thumb: 'images/works/works-exhibitions-wonderia-03.jpg',
        note:  'Cut 03 ／ レイアウトとアニメーションを担当' },
    ],
  },
  {
    id: 'live-performance',
    title: 'Live Performance',
    desc: 'ライブ・ステージ演出',
    thumb: 'images/thumb-live-performance.jpg',
    accent: '#FF7B00',
    videos: [
      { title: 'GRe4N BOYZ ライブ演出映像',
        platform: 'youtube',
        id:   '4VTacxTz7Q8',
        note: 'モーションキャプチャのクリーンアップ、アニメーション調整、クロスシミュレーションを担当 ／ 担当映像に代えて公式ライブダイジェストを掲載しています' },
    ],
  },
];
