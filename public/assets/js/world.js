/*!
 * world.js: the Tano scroll world at the top of the Foundations BT home page.
 * A pre-rendered camera flight, scrubbed by scroll, with the story's words as
 * HTML over it (src/components/World.astro, public/assets/css/world.css).
 *
 * Adapted from the scrub engine of scroll-world
 * (https://github.com/oso95/scroll-world, references/scrub-engine.js),
 * MIT License, Copyright (c) 2026 cyw. Full notice: /assets/js/world.LICENSE.txt
 */
/* What is kept from that engine, because each line was learned the hard way:
 *   - every clip is fetched whole as a Blob and scrubbed from an object URL,
 *     so seeking never depends on the host answering HTTP range requests;
 *   - clips load only near the viewport;
 *   - seeks are coalesced: currentTime is never set while the video is still
 *     `seeking`, so a fast flick cannot pile seeks up and freeze the picture;
 *   - a poster stays up until the video has painted a frame, and on touch
 *     devices every video is primed (muted play, then pause) on the first
 *     touch, which is what keeps iOS from showing a blank scene;
 *   - a resize that only changes the height (a phone's URL bar) is ignored;
 *   - each section has its own `scroll` weight and `linger`.
 *
 * What is different here:
 *   - it hydrates server-rendered HTML instead of building the words from a
 *     config object. Without JavaScript the same markup is a readable stack;
 *   - the world is one block inside <main>: a tall container whose height is
 *     the scroll track, with a sticky stage inside it. Progress is measured
 *     against that container, and the rest of the page follows it;
 *   - portrait viewports get the 9:16 film, everything else the 16:9 film;
 *   - a rotation or a resize keeps the reader at the same point of the story;
 *   - the words never scroll by themselves. When they are taller than the
 *     room their card may take (a small phone, a script that runs long, a page
 *     zoomed to 400%), the page's own scroll carries them past the card, so a
 *     swipe that starts on the card moves the story;
 *   - on phones, tablets and any window near 4:3 the card is a sheet that
 *     the scroll slides up from the foot of the stage, and the film is lifted
 *     with it, so that the sheet does not cover the people of the story;
 *   - with prefers-reduced-motion, Save-Data or a 2G connection there is no
 *     video at all: the sections' hero stills cross-fade;
 *   - far clips are released again, and a clip that is loading or has failed
 *     leaves a still picture in place: the clip's first frame near the start
 *     of a section, the section's hero still further in.
 *
 * Pacing is read from the markup, so it can be tuned without editing this
 * file: data-scroll and data-linger on each .world-section, and
 * data-connector-scroll and data-crossfade on the [data-world] container
 * (all in viewport-heights, linger 0..1).
 */
(function () {
  'use strict';
  var html = document.documentElement;
  var root = document.querySelector('[data-world]');
  if (!root) return;

  // Anything that goes wrong here falls back to the stacked story, which is
  // what the page is without the "world-js" class.
  try {
    init();
  } catch (e) {
    html.classList.remove('world-js');
    if (window.console) console.error(e);
  }

  function init() {
    var stage = root.querySelector('.world-stage');
    var film = root.querySelector('.world-film');
    var track = root.querySelector('.world-track');
    var bar = root.querySelector('.world-progress span');
    var dataEl = root.querySelector('.world-data');
    var skip = root.querySelector('.world-skip');
    var rail = root.querySelector('.world-rail');
    var hint = root.querySelector('.world-hint');
    var articles = [].slice.call(root.querySelectorAll('.world-section'));
    var railLinks = [].slice.call(root.querySelectorAll('.world-rail a'));
    var N = articles.length;
    var data = dataEl ? JSON.parse(dataEl.textContent) : null;
    if (!stage || !film || !track || !N || !data || data.sections.length !== N || data.connectors.length !== N - 1) {
      throw new Error('world: the markup and the film data do not match');
    }

    var mq = function (q) { return window.matchMedia ? window.matchMedia(q) : { matches: false }; };
    var mqPortrait = mq('(orientation: portrait)');
    var reduce = mq('(prefers-reduced-motion: reduce)').matches;
    // Input type does not change mid-session.
    var coarse = mq('(hover: none) and (pointer: coarse)').matches;
    var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    var lite = !!(conn && (conn.saveData || /^(slow-2g|2g)$/.test(conn.effectiveType || '')));
    var canScrub = !!(window.fetch && window.Blob && window.URL && URL.createObjectURL && window.requestAnimationFrame);
    // No video at all: only the hero stills, cross-fading.
    var stills = reduce || lite || !canScrub;
    var variant = mqPortrait.matches ? 'm' : 'd';
    var fps = +data.fps || 24;
    var anchoring = !!(window.CSS && CSS.supports && CSS.supports('overflow-anchor', 'auto'));

    var LOAD_WIN = 1.6;                 // load clips this many viewport-heights ahead
    var KEEP_WIN = coarse || (navigator.deviceMemory && navigator.deviceMemory <= 4) ? 3 : 6; // release beyond
    var POSTER_WIN = 2.6;               // posters are small: fetch them a little earlier
    var MAX_PARALLEL = 3;
    var NEAR = 0.3;                     // seconds of film: closer than this is "the same picture"
    var MAX_SCROLL = 5;                 // the longest a tall card may make its section (viewport-heights)

    var clamp = function (x, a, b) { a = a == null ? 0 : a; b = b == null ? 1 : b; return Math.min(b, Math.max(a, x)); };
    var smooth = function (x) { x = clamp(x); return x * x * (3 - 2 * x); };
    // Monotone remap of scroll to time: the camera settles mid-scene, where
    // the words peak, and moves quicker near the seams. f(0)=0 and f(1)=1, so
    // the seam frames are untouched.
    var lingerEase = function (x, L) { L = clamp(L); var c = x - 0.5; return (1 - L) * x + L * (4 * c * c * c + 0.5); };
    var num = function (v, fallback) { var n = parseFloat(v); return isFinite(n) && n >= 0 ? n : fallback; };
    var srcOf = function (img) { return img.currentSrc || img.src || ''; };
    var raf = function (fn) { if (window.requestAnimationFrame) window.requestAnimationFrame(fn); else setTimeout(fn, 16); };

    // ---- the chain: section 0, connector 1, section 1, … section N-1 ----
    var SEG = [], SECT = [];
    articles.forEach(function (article, i) {
      var s = segment('section', i, data.sections[i], article);
      SEG.push(s); SECT.push(s);
      if (i < N - 1) SEG.push(segment('connector', i, data.connectors[i], null));
    });
    function segment(kind, si, media, article) {
      return { kind: kind, si: si, media: media, article: article, id: article ? article.getAttribute('data-section') : null,
        card: article ? article.querySelector('.world-card') : null, body: article ? article.querySelector('.world-card__in') : null,
        tall: false, over: 0, lift: 0, slack: 0,
        base: 1, w: 1, linger: 0, start: 0, end: 0, fadeFrom: 0, fadeTo: 0, dist: 0,
        el: null, img: null, picture: false, poster: '', at: 'first', decoded: '', video: null, url: null, ctrl: null,
        state: 'idle', token: 0, tries: 0, painted: false, arriving: false, catching: 0,
        shown: false, op: -1, cur: 0, target: 0, cop: -1 };
    }
    SECT.forEach(function (s) { if (!s.card || !s.body) throw new Error('world: a section has no card'); });

    // ---- scenes: one per clip (film), or one per section (stills) ----
    var SCENES = SEG.filter(function (s) { return !stills || s.kind === 'section'; });
    var firstPicture = articles[0].querySelector('.world-still');
    SCENES.forEach(function (s, j) {
      var el = document.createElement('div');
      el.className = 'world-scene';
      el.style.zIndex = String(j + 1);          // a later scene dissolves in over the earlier one
      if (j === 0 && firstPicture) {
        // The overture's poster is already on screen (it is in the HTML, and
        // preloaded): move it here instead of fetching it again.
        el.appendChild(firstPicture);
        s.img = firstPicture.querySelector('img');
        s.picture = true;
      } else {
        s.img = document.createElement('img');
        s.img.alt = '';
        // A poster is shown the moment its scene is: it must not paint a
        // frame late.
        s.img.decoding = 'sync';
        el.appendChild(s.img);
      }
      s.img.addEventListener('load', function () { posterLoaded(s); });
      film.appendChild(el);
      s.el = el;
      if (s.img.complete && s.img.naturalWidth > 0) posterLoaded(s);
    });

    // Loaded is not yet decoded: a picture that is shown before its pixels are
    // ready paints nothing for a frame or more. A scene counts as having
    // something to show only once its poster has decoded.
    function posterLoaded(s) {
      var img = s.img, url = srcOf(img);
      var done = function () { if (srcOf(img) === url) { s.decoded = url; requestRead(); } };
      if (!img.decode) { done(); return; }
      try { img.decode().then(done, function () { if (img.naturalWidth > 0) done(); }); } catch (e) { done(); }
    }

    // Deep links: #story-<id> is a point on the scroll track, not the article
    // (every article sits in the sticky stage). Moving the ids onto anchors at
    // each section's landing point lets the browser's own fragment navigation
    // land in the right place.
    SECT.forEach(function (s) {
      var a = document.createElement('span');
      a.className = 'world-anchor';
      a.id = s.article.id;
      s.article.removeAttribute('id');
      root.appendChild(a);
      s.anchor = a;
    });

    var unit = 0, trackPx = 0, stageTop = 0, stageH = 0, fadePx = 0, laidOutW = 0, geometry = '';
    var sheet = false, filmMove = '';
    var rtl = html.getAttribute('dir') === 'rtl';
    var active = -1, lastTop = null, seenTop = null, held = null, place = null;
    var ticking = false, rafId = 0, inflight = 0, userReady = false;

    // ---- pictures that stand in for a clip ----
    function posterUrl(s) {
      return (s.media[s.at] || s.media.first)[variant];
    }
    function setPoster(s) {
      if (s.picture) return;                    // <picture> follows the orientation by itself
      if (s.painted) return;                    // hidden under its clip
      // Film: the hero still is the middle of a section, the first frame its
      // start. Whichever is nearer to where the reader is stands in for the
      // clip (a deep link lands mid-section; the last section ends past its
      // middle, on the film's last frame where the renderer wrote one), with a
      // little slack so it does not flip back and forth.
      if (s.kind === 'section') {
        if (stills) s.at = 'still';
        else if (s.media.last && s.target > (s.at === 'last' ? 0.74 : 0.8)) s.at = 'last';
        else s.at = s.target > (s.at === 'first' ? 0.3 : 0.2) ? 'still' : 'first';
      }
      var url = posterUrl(s);
      if (s.poster !== url) { s.poster = url; s.img.src = url; }
    }
    function posterReady(s) { return !!s.decoded && s.decoded === srcOf(s.img) && s.img.complete && s.img.naturalWidth > 0; }
    /** A clip that has just come on stage and is still far from where the
     *  scroll is (it loaded a moment ago, or the reader jumped): its picture is
     *  of somewhere else until that seek lands. Half a second at the most. */
    function lagging(s) {
      var v = s.video, now = Date.now();
      if (!v || s.state !== 'ready') return false;
      if (Math.abs(v.currentTime - timeAt(s.target, v)) > NEAR) { if (!s.catching) s.catching = now; }
      else if (!v.seeking) s.catching = 0;
      if (s.catching && now - s.catching > 500) s.catching = 0;
      return !!s.catching;
    }
    function paintable(s) {
      if (s.arriving) { if (lagging(s)) return false; s.arriving = false; }
      return s.painted || posterReady(s);
    }

    // ---- the cards ----
    /** Where a section's words are fully shown, as a part of its scroll.
     *  Words that are taller than their card travel from top to foot across
     *  this window. */
    function plateau(i, tall) {
      if (i === 0) return tall ? [0.02, 0.38] : [0, 0];
      if (i === N - 1) return [0.4, tall ? 0.92 : 1];
      return [0.3, 0.7];
    }

    /** Measure every card against the stage. The room it has is the stage less
     *  the section's block padding, which world.css sets per layout (it keeps
     *  the words clear of "Skip the story"). world.css also says whether the
     *  card is a sheet at the foot of the stage (--world-sheet), and how much
     *  of the stage a sheet may take (--world-sheet-max). */
    function measure() {
      stageH = stage.clientHeight;
      var css = getComputedStyle(stage), was = sheet;
      sheet = css.getPropertyValue('--world-sheet').trim() === '1';
      var most = sheet ? num(css.getPropertyValue('--world-sheet-max'), 0.5) * stageH : stageH;
      if (sheet !== was) SECT.forEach(function (s) { s.cop = -1; });   // read() writes them again
      // In a sheet the hint is the last line of the words.
      if (hint) { var home = sheet ? SECT[0].body : SECT[0].article; if (hint.parentNode !== home) home.appendChild(hint); }
      // A film that is lifted needs the picture it has below the stage: the
      // layer takes the film's whole height instead of the stage's.
      var filmH = Math.max(stageH, stage.clientWidth * (variant === 'm' ? 16 / 9 : 9 / 16));
      var pos = parseFloat(getComputedStyle(SCENES[0].img).objectPosition.split(' ')[1]);
      var cut = (filmH - stageH) * (isFinite(pos) ? pos / 100 : 0.5);
      film.style.top = sheet ? (-cut).toFixed(1) + 'px' : '';
      film.style.height = sheet ? filmH.toFixed(1) + 'px' : '';
      film.style.bottom = sheet ? 'auto' : '';
      SECT.forEach(function (s) {
        var cs = getComputedStyle(s.article);
        var top = parseFloat(cs.paddingTop) || 0, bottom = parseFloat(cs.paddingBottom) || 0;
        var words = Math.ceil(s.body.getBoundingClientRect().height);
        // A line or so more than a sheet's share is better than moving words.
        var share = words <= most + (sheet ? 0.05 * stageH : 0) ? words : Math.max(most, 230);
        var room = Math.floor(Math.min(stageH - top - bottom, share));
        var over = words - room;
        var tall = over >= 1;
        s.over = tall ? over : 0;
        if (tall) s.article.style.setProperty('--world-card-max', room + 'px');
        else s.article.style.removeProperty('--world-card-max');
        if (tall !== s.tall) {
          s.tall = tall;
          s.article.classList.toggle('is-tall', tall);
          ['--world-pan', '--world-above', '--world-below', '--world-shift'].forEach(function (p) { s.article.style.removeProperty(p); });
        }
        liftFor(s, Math.min(words, room), top, filmH, cut);
      });
      placeHint();
    }

    /** How far the film is lifted while a section's sheet is up: enough to
     *  bring the feet of the people in its picture clear of the sheet, never
     *  so much that their heads leave the stage. `slack` is the part of that
     *  for which the film has picture to spare below the stage; the rest opens
     *  a strip under the film, which only ever exists behind the sheet. */
    function liftFor(s, cardH, top, filmH, cut) {
      s.lift = s.slack = 0;
      var band = (s.article.getAttribute('data-people-' + variant) || '').split(' ').map(parseFloat);
      if (!sheet || !(band[0] < band[1])) return;
      var below = filmH - stageH - cut;
      var head = band[0] * filmH - cut, foot = band[1] * filmH - cut;
      var want = clamp(foot - (stageH - cardH - 8), 0, Math.max(0, head - top));
      s.slack = Math.min(want, below);
      s.lift = Math.min(want - s.slack, Math.max(0, cardH - 24));
    }
    /** The slack part of the lift is there between sections too: it glides
     *  from one section's to the next's. */
    function slackAt(yc) {
      for (var i = 0; i < N; i++) {
        var s = SECT[i], next = SECT[i + 1];
        var from = s.start + plateau(i, s.tall)[1] * (s.end - s.start);
        if (!next || yc <= from) return s.slack;
        var to = next.start + plateau(i + 1, next.tall)[0] * (next.end - next.start);
        if (yc < to) return s.slack + (next.slack - s.slack) * smooth((yc - from) / (to - from));
      }
      return 0;
    }

    /** "Scroll to follow the story" is the last line of a sheet; otherwise it
     *  stands at the foot of the stage, and only where it is clear of
     *  everything else, so it can never be cut off. */
    function placeHint() {
      if (!hint) return;
      var s = SECT[0];
      var ok = sheet || !s.tall;
      if (ok && !sheet) {
        // The card and the hint share one transform, so their boxes compare
        // at any scroll position; the stage's own furniture gets a margin.
        var h = hint.getBoundingClientRect(), st = stage.getBoundingClientRect();
        var hit = function (el, pad) {
          if (!el) return false;
          var r = el.getBoundingClientRect();
          if (!r.width || !r.height) return false;
          return !(h.right <= r.left - pad || h.left >= r.right + pad || h.bottom <= r.top - pad || h.top >= r.bottom + pad);
        };
        ok = h.width > 0 && h.left >= st.left + 4 && h.right <= st.right - 4 && h.top >= st.top + 8 && h.bottom <= st.bottom + 12 &&
          !hit(s.card, 4) && !hit(skip, 8) && !hit(rail, 6);
      }
      hint.classList.toggle('is-placed', ok);
    }

    function layout() {
      var before = trackPx ? { geometry: geometry, place: place, y: scrollPos() } : null;
      var connW = num(root.getAttribute('data-connector-scroll'), 0.7);
      var crossfade = num(root.getAttribute('data-crossfade'), 0.08);
      var baseTotal = 0;
      SEG.forEach(function (s) {
        s.base = s.article ? num(s.article.getAttribute('data-scroll'), 1.25) : connW;
        s.linger = s.article ? clamp(num(s.article.getAttribute('data-linger'), 0)) : 0;
        baseTotal += s.base;
      });
      // The heights are CSS: the track is units x 100vh, the container is the
      // track plus one stage. vh does not change when a phone's URL bar
      // slides, and the stage (which does follow the bar) is the container's
      // only child in the flow, so nothing moves and the scroll position
      // holds. On touch devices both heights are frozen in pixels as well,
      // for browsers whose vh does move.
      root.style.setProperty('--world-units', String(+baseTotal.toFixed(4)));
      root.style.height = '';
      track.style.height = '';
      trackPx = track.offsetHeight;
      if (!trackPx) throw new Error('world: the scroll track has no height (is world.css loaded?)');
      var vh = trackPx / baseTotal;
      stageTop = parseFloat(getComputedStyle(stage).top) || 0;
      measure();
      // Words taller than their card are carried past by the scroll (read()).
      // Its section gets enough scroll for that to happen at reading pace:
      // about a pixel of words for a pixel of page.
      var total = 0;
      SECT.forEach(function (s, i) { var p = plateau(i, true); s.w = s.tall ? clamp(s.over / ((p[1] - p[0]) * vh), s.base, MAX_SCROLL) : s.base; });
      SEG.forEach(function (s) { if (!s.article) s.w = s.base; total += s.w; });
      if (Math.abs(total - baseTotal) > 0.0001) {
        root.style.setProperty('--world-units', String(+total.toFixed(4)));
        trackPx = track.offsetHeight;
      }
      if (coarse) {
        root.style.height = root.offsetHeight + 'px';
        track.style.height = trackPx + 'px';
      }
      unit = trackPx / total;
      fadePx = crossfade * unit;
      laidOutW = window.innerWidth;
      var off = 0;
      SEG.forEach(function (s) { s.start = off * unit; off += s.w; s.end = off * unit; });
      SCENES.forEach(function (s, j) {
        // Film: the next clip dissolves in over the last `crossfade` of this
        // one, holding its first frame. Stills: the next still dissolves in
        // across the whole connector between the two sections.
        s.fadeTo = s.start;
        s.fadeFrom = j === 0 ? s.start : (stills ? SCENES[j - 1].end : s.start - fadePx);
      });
      SECT.forEach(function (s, i) { s.anchor.style.top = Math.round(jumpY(i)) + 'px'; });
      geometry = SEG.map(function (s) { return Math.round(s.end); }).join();
      // The track is measured in viewport-heights, so a rotation or a new
      // window height puts the same pixel offset at another point of the
      // film. Take the reader back to where they were in the story. Past the
      // world the browser's scroll anchoring already holds the page (and knows
      // the text there better); where there is none, keep the distance.
      if (before && before.place && !(before.place.past > 0 && anchoring)) {
        var seg = SEG[before.place.i], want = before.y;
        if (before.geometry !== geometry) want = seg.start + before.place.local * (seg.end - seg.start) + before.place.past;
        if (Math.abs(want - scrollPos()) > 1) scrollToY(want, 'auto');
      }
      read();
    }

    /** Pixels scrolled since the stage pinned: 0 at the start of the flight. */
    function scrollPos() { return stageTop - root.getBoundingClientRect().top; }
    function scrollToY(y, behavior) {
      var top = Math.round((window.pageYOffset || 0) + root.getBoundingClientRect().top - stageTop + y);
      try { window.scrollTo({ top: top, behavior: behavior || 'auto' }); }
      catch (e) { window.scrollTo(0, top); }
    }
    /** Where a section is at its best: the landing for the overture, the
     *  middle (the linger point) for every other section. A card that has to
     *  travel is met at its top instead. */
    function jumpY(i) {
      var s = SECT[i];
      if (i === 0) return 0;
      return s.start + (s.end - s.start) * (s.tall ? plateau(i, true)[0] : 0.5);
    }
    function jumpTo(i, allowSmooth) {
      var y = jumpY(i), here = scrollPos();
      // A long smooth scroll would drag every clip on the way through the loader.
      var gentle = allowSmooth && !reduce && Math.abs(y - here) <= 3.2 * unit;
      scrollToY(y, gentle ? 'smooth' : 'auto');
      if (!gentle) read();
    }
    function indexOfId(id) {
      for (var i = 0; i < N; i++) if (SECT[i].id === id) return i;
      return -1;
    }

    function show(s, op) {
      if (op > 0.001) {
        if (!s.shown) { s.shown = true; s.el.style.visibility = 'visible'; }
        if (s.op !== op) { s.op = op; s.el.style.opacity = op >= 0.999 ? '1' : op.toFixed(3); }
      } else if (s.shown) {
        s.shown = false; s.op = 0;
        s.el.style.visibility = 'hidden'; s.el.style.opacity = '0';
      }
    }

    function requestRead() {
      if (ticking) return;
      ticking = true;
      raf(read);
    }

    function read() {
      ticking = false;
      var y = scrollPos();
      var yc = clamp(y, 0, trackPx);
      var i, s;

      // ---- where the clips should be ----
      for (i = 0; i < SEG.length; i++) {
        s = SEG[i];
        var local = clamp((yc - s.start) / (s.end - s.start));
        s.target = s.linger ? lingerEase(local, s.linger) : local;
        s.dist = y < s.start ? s.start - y : (y > s.end ? y - s.end : 0);
        if (s.el && s.dist < POSTER_WIN * unit) setPoster(s);
      }

      // ---- the film ----
      var top = 0;
      for (i = 0; i < SCENES.length; i++) if (yc >= SCENES[i].fadeTo) top = i;
      var topScene = SCENES[top];
      if (topScene !== seenTop) {
        // Coming on stage: go straight to where the scroll is, no easing.
        seenTop = topScene;
        topScene.arriving = true;
        topScene.cur = topScene.target;
      }
      // Never a blank stage, and never a picture of somewhere else: until the
      // scene on top has the right thing to show, the last scene that did
      // stays up, over it.
      var ready = paintable(topScene);
      var hold = !ready && lastTop && lastTop !== topScene ? lastTop : null;
      for (i = 0; i < SCENES.length; i++) {
        s = SCENES[i];
        var op = 0;
        if (i === top || s === hold) op = 1;
        else if (i === top + 1 && yc > s.fadeFrom) op = smooth((yc - s.fadeFrom) / Math.max(s.fadeTo - s.fadeFrom, 1));
        show(s, op);
      }
      if (hold !== held) {
        if (held) held.el.classList.remove('is-held');
        if (hold) hold.el.classList.add('is-held');
        held = hold;
      }
      if (ready) lastTop = topScene;
      else if (topScene.video) requestRead();    // look again until its seek has landed
      if (!stills) { schedule(); kick(); }

      // ---- the words ----
      for (i = 0; i < N; i++) {
        s = SECT[i];
        var pr = clamp((yc - s.start) / (s.end - s.start));
        var before = yc < s.start, after = yc > s.end;
        var win = plateau(i, s.tall);
        var cop;
        if (i === 0) cop = after ? 0 : smooth(1 - (pr - win[1]) / (s.tall ? 0.4 : 0.62));   // greets on landing
        else if (i === N - 1) cop = before ? 0 : smooth(pr / 0.4);                          // holds its buttons at the end
        else cop = before || after ? 0 : smooth(Math.min(pr, 1 - pr) / 0.3);                // full from 30% to 70%
        cop = +cop.toFixed(3);
        if (cop !== s.cop) {
          s.cop = cop;
          // A sheet slides up from the foot of the stage, solid, so that the
          // strip the lifted film leaves is always behind it. (Reduced motion
          // too: it moves with the scroll, as the page itself does.)
          s.article.style.opacity = sheet ? (cop > 0 ? '1' : '0') : String(cop);
          s.article.style.setProperty('--world-rise', String(sheet ? cop : 1));
          s.article.classList.toggle('is-active', cop > 0.5);
        }
        if (s.tall) {
          // Too tall for the card: the scroll carries the words from their
          // top to their foot while the card is fully shown.
          var pan = clamp((pr - win[0]) / (win[1] - win[0]));
          s.article.style.setProperty('--world-pan', (-s.over * pan).toFixed(1) + 'px');
          s.article.style.setProperty('--world-above', clamp(s.over * pan / 24).toFixed(2));
          s.article.style.setProperty('--world-below', clamp(s.over * (1 - pan) / 24).toFixed(2));
        } else if (!reduce) {
          var shift = i === 0 ? -pr * 0.04 : (i === N - 1 ? (1 - smooth(pr / 0.4)) * 0.02 : (0.5 - pr) * 0.04);
          s.article.style.setProperty('--world-shift', (shift * stageH).toFixed(1) + 'px');
        }
      }

      // ---- the film gives way to a sheet ----
      var up = 0;
      if (sheet) {
        up = slackAt(yc);
        for (i = 0; i < N; i++) if (SECT[i].cop > 0) up += SECT[i].lift * SECT[i].cop * SECT[i].cop;
      }
      // (Right to left, the film is mirrored: world.css.)
      var move = up > 0.05 ? 'translate3d(0,' + (-up).toFixed(1) + 'px,0)' + (rtl ? ' scaleX(-1)' : '') : '';
      if (move !== filmMove) { filmMove = move; film.style.transform = move; }

      // ---- rail and progress ----
      var ci = 0;
      for (i = 0; i < SEG.length; i++) if (yc >= SEG[i].start) ci = i;
      var cur = SEG[ci];
      var here = (yc - cur.start) / (cur.end - cur.start);
      var near = cur.kind === 'section' ? cur.si : (here > 0.5 ? cur.si + 1 : cur.si);
      if (near !== active) {
        active = near;
        railLinks.forEach(function (a, k) {
          if (k === near) a.setAttribute('aria-current', 'step'); else a.removeAttribute('aria-current');
        });
        root.setAttribute('data-active', SECT[near].id);
      }
      if (bar) bar.style.transform = 'scaleX(' + clamp(y / trackPx).toFixed(4) + ')';
      // The reader's place in the story, for layout() to come back to.
      place = { i: ci, local: clamp(here), past: y > trackPx ? y - trackPx : (y < 0 ? y : 0) };
    }

    // ---- clips ----
    function schedule() {
      var want = [], i, s;
      for (i = 0; i < SEG.length; i++) {
        s = SEG[i];
        if (s.dist < LOAD_WIN * unit) { if (s.state === 'idle') want.push(s); }
        else if (s.dist > KEEP_WIN * unit) { if (s.state === 'loading' || s.state === 'ready') release(s); }
      }
      want.sort(function (a, b) { return a.dist - b.dist; });
      while (want.length && inflight < MAX_PARALLEL) load(want.shift());
    }

    function load(s) {
      var token = ++s.token, settled = false;
      var settle = function () { if (!settled) { settled = true; inflight--; } };
      s.state = 'loading';
      inflight++;
      s.ctrl = window.AbortController ? new AbortController() : null;
      fetch(s.media.clip[variant], s.ctrl ? { signal: s.ctrl.signal } : undefined)
        .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.blob(); })
        .then(function (blob) {
          settle();
          if (s.token === token) attach(s, blob);
          requestRead();
        })
        .catch(function () {
          settle();
          if (s.token === token) fail(s);       // a different token: let go on purpose
          requestRead();
        });
    }

    function attach(s, blob) {
      detach(s);
      var v = document.createElement('video');
      v.className = 'world-scene__video';
      v.muted = true; v.defaultMuted = true; v.playsInline = true; v.preload = 'auto';
      v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('webkit-playsinline', '');
      v.setAttribute('aria-hidden', 'true'); v.setAttribute('disableremoteplayback', '');
      v.tabIndex = -1; v.disablePictureInPicture = true;
      s.ctrl = null;
      s.url = URL.createObjectURL(blob);
      s.video = v;
      v.addEventListener('loadedmetadata', function () {
        if (s.video !== v) return;
        s.state = 'ready';
        // Go straight to where the scroll is, and now: a clip that loads
        // behind the reader has to be on its last frame before it can be
        // scrolled back into, and its first painted frame should be the
        // right one.
        s.cur = s.target;
        try { var t = timeOf(s, v); if (Math.abs(v.currentTime - t) > 0.001) v.currentTime = t; } catch (e) {}
        kick();
      });
      v.addEventListener('loadeddata', function () {
        try { v.pause(); } catch (e) {}
        if (userReady) prime(v);
      });
      v.addEventListener('seeked', requestRead);
      v.addEventListener('error', function () { if (s.video === v) { release(s); fail(s); requestRead(); } });
      // The poster stays underneath until a frame has really been painted: on
      // iOS a muted video that was seeked but never played stays blank.
      var painted = function () {
        if (s.video !== v) return;
        s.painted = true;
        s.el.classList.add('has-clip');
        requestRead();
      };
      if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(painted);
      else v.addEventListener('seeked', painted, { once: true });
      v.src = s.url;
      s.el.appendChild(v);
    }

    /** Take a segment's video off the page and free its blob. */
    function detach(s) {
      if (s.video) {
        try { s.video.pause(); s.video.removeAttribute('src'); s.video.load(); } catch (e) {}
        if (s.video.parentNode) s.video.parentNode.removeChild(s.video);
        s.video = null;
      }
      if (s.url) { URL.revokeObjectURL(s.url); s.url = null; }
      s.painted = false;
      s.catching = 0;
      if (s.el) s.el.classList.remove('has-clip');   // connectors have no scene of their own in stills mode
    }

    /** Let a clip go, at whatever stage it is: a fetch still running, a blob
     *  attached but not yet readable, or a video that was being scrubbed. */
    function release(s) {
      s.token++;
      if (s.ctrl) { try { s.ctrl.abort(); } catch (e) {} s.ctrl = null; }
      detach(s);
      s.state = 'idle';
    }

    // A still picture is there, so a failed clip is not a hole. One retry,
    // later.
    function fail(s) {
      s.state = 'failed';
      s.ctrl = null;
      if (++s.tries < 2) setTimeout(function () { if (s.state === 'failed') { s.state = 'idle'; requestRead(); } }, 6000);
    }

    // ---- scrubbing ----
    function kick() { if (!rafId && !stills) rafId = requestAnimationFrame(frame); }
    function frame() {
      rafId = 0;
      var busy = false, front = false, i, s, v, t;
      var eps = coarse ? 0.02 : 0.008;          // a coarser seek step on phones: fewer decodes
      // Clips on screen ease toward the scroll position.
      for (i = 0; i < SEG.length; i++) {
        s = SEG[i]; v = s.video;
        if (!s.shown || s.state !== 'ready' || !v) continue;
        // Never queue a seek while the decoder is still resolving the last
        // one; `cur` keeps easing, so it snaps to the latest target when free.
        if (v.seeking) { busy = front = true; continue; }
        var diff = s.target - s.cur;
        // Ease small moves; go straight there after a jump. The easing
        // tightens towards a clip's two ends: the next clip starts exactly
        // where the scroll is, so a clip that still trailed the scroll at the
        // join would skip the film in between.
        var ease = Math.max(0.18, 1 - Math.min(s.target, 1 - s.target) / 0.1);
        if (Math.abs(diff) < 0.0005 || Math.abs(diff) > 0.3) s.cur = s.target; else { s.cur += diff * ease; busy = true; }
        t = timeOf(s, v);
        if (Math.abs(v.currentTime - t) > eps) { try { v.currentTime = t; busy = front = true; } catch (e) {} }
      }
      // Clips off screen are parked where the scroll says (the one behind on
      // its last frame, the one ahead on its first), with a single seek. The
      // neighbours of what is on screen park at once, because the reader can
      // scroll into them at any moment; the rest wait until nothing on screen
      // needs the decoder.
      for (i = 0; i < SEG.length; i++) {
        s = SEG[i]; v = s.video;
        if (s.shown || s.state !== 'ready' || !v) continue;
        s.cur = s.target;
        if (v.seeking) { busy = true; continue; }
        t = timeOf(s, v);
        if (Math.abs(v.currentTime - t) > eps) {
          busy = true;
          var next = (i > 0 && SEG[i - 1].shown) || (i < SEG.length - 1 && SEG[i + 1].shown);
          if (!front || next) { try { v.currentTime = t; } catch (e) {} }
        }
      }
      if (busy) kick();
    }
    function timeAt(x, v) {
      var dur = v.duration || 1;
      return Math.min(clamp(x) * dur, Math.max(0, dur - 0.5 / fps));   // never past the last frame
    }
    function timeOf(s, v) { return timeAt(s.cur, v); }

    // iOS needs a user gesture before a muted video will decode and paint
    // reliably. On the first touch every loaded clip is primed (muted play,
    // then pause); clips that load later prime themselves.
    function prime(v) {
      if (!coarse || !v) return;
      try {
        var p = v.play();
        if (p && p.then) p.then(function () { try { v.pause(); } catch (e) {} kick(); }).catch(function () {});
      } catch (e) {}
    }
    function onFirstGesture() {
      if (userReady) return;
      userReady = true;
      SEG.forEach(function (s) { prime(s.video); });
    }

    // ---- orientation: the other film ----
    function onOrientation() {
      var v = mqPortrait.matches ? 'm' : 'd';
      if (v !== variant) {
        variant = v;
        root.setAttribute('data-variant', variant);
        SEG.forEach(function (s) {
          release(s);
          s.tries = 0;
          if (s.el && s.poster) setPoster(s);
        });
      }
      layout();
    }

    // ---- keyboard ----
    /** The scroll position at which `el`, inside a card that travels, is
     *  inside its window; null when it already is at `fromY`. */
    function revealY(i, el, fromY) {
      var s = SECT[i], win = plateau(i, true), len = s.end - s.start;
      var c = s.body.getBoundingClientRect(), r = el.getBoundingClientRect();
      var room = s.body.offsetHeight - s.over, margin = 10;
      var lo = clamp((r.bottom - c.top + margin - room) / s.over), hi = clamp((r.top - c.top - margin) / s.over);
      if (lo > hi) lo = hi;                     // taller than the stage itself: show its top
      var pr = clamp((fromY - s.start) / len);
      var pan = clamp((pr - win[0]) / (win[1] - win[0]));
      var inWindow = i === 0 ? pr <= win[1] : (i === N - 1 ? pr >= win[0] : pr >= win[0] && pr <= win[1]);
      if (inWindow && fromY >= s.start && fromY <= s.end && pan >= lo && pan <= hi) return null;
      return s.start + (win[0] + clamp(pan, lo, hi) * (win[1] - win[0])) * len;
    }
    function bringIntoView(i, el) {
      var s = SECT[i], y = null;
      if (s.tall) y = revealY(i, el, scrollPos());
      else if (s.cop < 0.99) y = jumpY(i);
      if (y == null || Math.abs(y - scrollPos()) < 1) return false;
      scrollToY(y, 'auto');
      read();
      return true;
    }

    // ---- events ----
    window.addEventListener('scroll', requestRead, { passive: true });
    // Mobile browsers fire `resize` each time the URL bar slides in or out.
    // Only a change of width (or a rotation) lays the world out again.
    window.addEventListener('resize', function () {
      if (coarse && window.innerWidth === laidOutW) return;
      layout();
    });
    if (mqPortrait.addEventListener) mqPortrait.addEventListener('change', onOrientation);
    else if (mqPortrait.addListener) mqPortrait.addListener(onOrientation);
    window.addEventListener('orientationchange', function () { setTimeout(onOrientation, 120); });
    window.addEventListener('load', layout);
    window.addEventListener('pageshow', requestRead);
    window.addEventListener('pointerdown', onFirstGesture, { once: true, passive: true });
    window.addEventListener('touchstart', onFirstGesture, { once: true, passive: true });
    // Web fonts change the height of the words.
    if (document.fonts && document.fonts.ready && document.fonts.ready.then) document.fonts.ready.then(function () { if (trackPx) layout(); });
    // The stage follows a phone's URL bar, and a card's height follows its
    // text: fit the cards again, without touching the scroll track.
    if (window.ResizeObserver) {
      var fitter = new ResizeObserver(function () { if (trackPx) { measure(); requestRead(); } });
      fitter.observe(stage);
      SECT.forEach(function (s) { fitter.observe(s.body); });
    }
    // The stage clips; it must never scroll (a browser may try, to show a
    // focused link, where overflow:clip is not supported).
    stage.addEventListener('scroll', function () { if (stage.scrollTop) stage.scrollTop = 0; if (stage.scrollLeft) stage.scrollLeft = 0; });
    SECT.forEach(function (s) { s.card.addEventListener('scroll', function () { if (s.card.scrollTop) s.card.scrollTop = 0; }); });

    // The rail, and any other link to #story-<id>.
    document.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target && e.target.closest && e.target.closest('a[href^="#story-"]');
      if (!a) return;
      var i = indexOfId(a.getAttribute('href').slice(7));
      if (i < 0) return;
      e.preventDefault();
      jumpTo(i, true);
      try { history.replaceState(null, '', '#story-' + SECT[i].id); } catch (err) {}
    });

    // Keyboard: every section's links stay in the tab order. When focus lands
    // on something that is not showing, go to it, so focus is never invisible.
    root.addEventListener('focusin', function (e) {
      var el = e.target;
      if (!el || !el.closest) return;
      try { if (!el.matches(':focus-visible')) return; } catch (err) {}
      var article = el.closest('.world-section');
      if (article) {
        var i = articles.indexOf(article);
        if (i < 0) return;
        bringIntoView(i, el);
        // The browser also scrolls to a focused element, before or after this
        // event depending on the browser: look once more when it has.
        raf(function () { if (document.activeElement === el) bringIntoView(i, el); });
        return;
      }
      // "Skip the story" and the rail belong to the stage. Reached backwards
      // from the page below, the stage is on its way out under the site
      // header: pin it again, at the end of the story.
      if (stage.contains(el) && scrollPos() > trackPx + 1) { scrollToY(trackPx, 'auto'); read(); }
    });

    // For scripts/world-qa.mjs and for debugging from the console:
    // document.querySelector('[data-world]').worldState()
    root.worldState = function () {
      return {
        mode: stills ? 'stills' : 'film', variant: variant, reduce: reduce, lite: lite, coarse: coarse,
        y: scrollPos(), unit: unit, track: trackPx, stageTop: stageTop, stageHeight: stageH, fade: fadePx, fps: fps, active: SECT[active] ? SECT[active].id : null,
        sheet: sheet, place: place, held: held ? SEG.indexOf(held) : -1, hint: !!(hint && hint.classList.contains('is-placed')),
        segments: SEG.map(function (s) {
          var v = s.video;
          return {
            kind: s.kind, index: s.si, id: s.id, start: s.start, end: s.end, state: s.state, scene: !!s.el,
            shown: s.shown, opacity: s.shown ? s.op : 0, painted: s.painted, target: s.target, words: s.cop,
            tall: s.tall, over: s.over, lift: s.lift + s.slack, jump: s.article ? jumpY(s.si) : null,
            poster: s.img ? srcOf(s.img) : '',
            posterReady: !!(s.img && posterReady(s)),
            video: v ? {
              src: s.media.clip[variant], blob: v.src.slice(0, 5) === 'blob:', currentTime: v.currentTime, duration: v.duration,
              seekableEnd: v.seekable && v.seekable.length ? v.seekable.end(v.seekable.length - 1) : 0,
              width: v.videoWidth, height: v.videoHeight, seeking: v.seeking, readyState: v.readyState
            } : null
          };
        })
      };
    };

    root.setAttribute('data-mode', stills ? 'stills' : 'film');
    root.setAttribute('data-variant', variant);
    layout();
    root.classList.add('is-live');
    // The hint is only measured once it is laid out, which needs "is-live".
    placeHint();

    // A deep link that arrived with the page.
    var m = /^#story-([\w-]+)$/.exec(location.hash);
    var linked = m ? indexOfId(m[1]) : -1;
    if (linked >= 0) jumpTo(linked, false);
  }
})();
