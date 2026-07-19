/* ===========================================================
   共通スクリプト。data.js を読み込んだ後に実行してください。
   =========================================================== */

/* 画像が用意されていない場合、壊れたアイコンではなく
   カラー面が見えるように印を付ける（プロトタイプ用） */
function markMissingImages(scope) {
  scope.querySelectorAll('img').forEach((img) => {
    const fail = () => img.setAttribute('data-failed', '');
    if (img.complete && img.naturalWidth === 0) fail();
    img.addEventListener('error', fail);
  });
}

/* ヘッダーの背景をスクロールに応じて切り替え */
function initHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const onScroll = () => header.classList.toggle('is-stuck', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* スクロールでふわっと表示 */
function initReveal() {
  const targets = document.querySelectorAll('.reveal');
  if (!targets.length) return;

  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      io.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

  targets.forEach((el) => io.observe(el));
}

/* 埋め込みの URL を組み立てる */
function embedUrl(video) {
  if (video.platform === 'vimeo') {
    return `https://player.vimeo.com/video/${video.id}?autoplay=1`;
  }
  return `https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`;
}

/* 動画のサムネイル。YouTube は自動取得、それ以外は指定画像 */
function videoThumb(video) {
  if (video.thumb) return video.thumb;
  if (video.platform === 'youtube' && video.id) {
    return `https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`;
  }
  return '';
}

/* 再生に必要な情報が揃っているか */
function videoIsReady(video) {
  return video.platform === 'local' ? Boolean(video.src) : Boolean(video.id);
}

/* 実際に再生する要素を作る（クリック後に初めて呼ばれる） */
function buildPlayer(video) {
  if (video.platform === 'local') {
    const el = document.createElement('video');
    el.src = video.src;
    el.controls = true;
    el.autoplay = true;
    el.playsInline = true;
    el.preload = 'auto';
    return el;
  }

  const el = document.createElement('iframe');
  el.src = embedUrl(video);
  el.title = video.title;
  el.allow = 'autoplay; fullscreen; picture-in-picture';
  el.allowFullscreen = true;
  return el;
}

/* クリックされるまで動画本体を読み込まない（表示を軽くするため） */
function buildVideoCard(video, accent) {
  const card = document.createElement('article');
  card.className = 'video-card reveal';

  const frame = document.createElement('button');
  frame.className = 'video-card__frame';
  frame.type = 'button';
  frame.setAttribute('aria-label', `${video.title} を再生`);
  frame.style.setProperty('--accent', accent);

  const thumbSrc = videoThumb(video);
  if (thumbSrc) {
    const img = document.createElement('img');
    img.className = 'video-card__thumb';
    img.src = thumbSrc;
    img.alt = '';
    img.loading = 'lazy';
    // maxresdefault は動画によっては存在しないため、
    // 取得に失敗したら必ず存在する hqdefault に切り替える
    if (video.platform === 'youtube' && !video.thumb) {
      img.addEventListener('error', () => {
        const fallback = `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`;
        if (img.src !== fallback) img.src = fallback;
      });
    }
    frame.appendChild(img);
  } else {
    frame.style.background = `linear-gradient(145deg, ${accent}, #14131A 130%)`;
  }

  const play = document.createElement('span');
  play.className = 'video-card__play';
  frame.appendChild(play);

  frame.addEventListener('click', () => {
    if (!videoIsReady(video)) {
      alert('この動画はまだ設定されていません。js/data.js を確認してください。');
      return;
    }
    // ボタンの中に再生コントロールを入れるとクリックが競合するため、
    // 再生時はボタンごと div に置き換える
    const shell = document.createElement('div');
    shell.className = 'video-card__frame is-playing';
    shell.style.setProperty('--accent', accent);
    shell.appendChild(buildPlayer(video));
    frame.replaceWith(shell);
  });

  const title = document.createElement('h3');
  title.className = 'video-card__title';
  title.textContent = video.title;

  card.append(frame, title);

  if (video.note) {
    const note = document.createElement('p');
    note.className = 'video-card__note';
    note.textContent = video.note;
    card.appendChild(note);
  }

  return card;
}

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  markMissingImages(document);
});
