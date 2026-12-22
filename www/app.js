// 문의를 화면 이동 없이 보낸다. 실패하면 쓴 내용이 그대로 남는다.
(function () {
  var form = document.getElementById('form'), say = document.getElementById('say'), done = document.getElementById('done');
  if (!form || !window.fetch || !window.AbortController) return;
  var button = form.querySelector('button'), label = button.textContent, busy = false;

  // 같은 문의를 다시 눌러도 메일이 두 통 가지 않게 하는 표. 내용을 고치면 새로 만든다.
  function newToken() {
    var bytes = crypto.getRandomValues(new Uint8Array(16));
    form.elements.token.value = Array.from(bytes, function (b) { return b.toString(16).padStart(2, '0'); }).join('');
  }
  newToken();
  form.addEventListener('input', function () { if (!busy) newToken(); });

  function fail(message) {
    say.textContent = message + ' 쓰신 내용은 그대로 있습니다.';
    say.hidden = false;
    say.scrollIntoView({ block: 'nearest' });
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    if (busy) return;
    var body = new FormData(form), stop = new AbortController();
    var timer = setTimeout(function () { stop.abort(); }, 80000);
    busy = true; button.disabled = true; button.textContent = '보내는 중입니다'; say.hidden = true;
    form.querySelectorAll('input,textarea,select').forEach(function (el) { el.disabled = true; });
    fetch(form.getAttribute('action'), { method: 'POST', body: body, headers: { Accept: 'application/json' }, signal: stop.signal })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (data.ok !== true || !data.number) { fail(data.message || '보내지 못했습니다.'); return; }
        document.getElementById('number').textContent = data.number;
        form.reset(); newToken(); form.hidden = true; done.hidden = false; done.focus();
      })
      .catch(function () { fail('접수됐는지 확인하지 못했습니다. 다시 보내기를 눌러주세요. 이미 접수됐다면 두 번 가지 않습니다.'); })
      .finally(function () {
        clearTimeout(timer); busy = false; button.disabled = false; button.textContent = say.hidden ? label : '다시 보내기';
        form.querySelectorAll('input,textarea,select').forEach(function (el) { el.disabled = false; });
      });
  });
  document.getElementById('again').addEventListener('click', function () { done.hidden = true; form.hidden = false; form.elements.name.focus(); });
})();

// 오시는 길: 출발하는 곳을 고른다. 3D 지도가 없어도 글은 바뀐다.
var chosen = 'market', map = null;
(function () {
  var group = document.querySelector('.from'), buttons = group.querySelectorAll('button');
  function choose(name) {
    chosen = name;
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.go === name)); });
    document.querySelectorAll('.steps').forEach(function (s) { s.classList.toggle('off', s.dataset.way !== name); });
    if (map) map.go(name);
  }
  buttons.forEach(function (b) { b.addEventListener('click', function () { choose(b.dataset.go); }); });
  group.hidden = false; choose('market');
})();

// 3D 화덕과 3D 지도. 글자를 먼저 보여준 뒤에 불러오고, 문제가 생기면 사진과 약도로 바꾼다.
(function () {
  var root = document.documentElement, canvas = document.getElementById('oven'), times = document.querySelector('.times'), box = document.getElementById('map');
  if (!root.classList.contains('d3')) return;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function flat() { root.classList.remove('d3'); times.hidden = true; }
  function load() {
    var font = document.fonts ? Promise.race([document.fonts.load('172px "Do Hyeon"', canvas.dataset.sign + box.dataset.market), new Promise(function (r) { setTimeout(r, 2500); })]).catch(function () {}) : Promise.resolve();
    Promise.all([import('./scene.js'), font]).then(function (all) {
      var scene = all[0].start(canvas, { sign: canvas.dataset.sign, still: still, first: 1, onLost: flat }), buttons = times.querySelectorAll('button');
      canvas.classList.add('on'); times.hidden = false;
      buttons.forEach(function (b) {
        b.addEventListener('click', function () {
          scene.pick(Number(b.dataset.bread));
          buttons.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        });
      });
      // 지도는 가까이 내려왔을 때 만든다.
      new IntersectionObserver(function (seen, watcher) {
        if (!seen[0].isIntersecting) return;
        watcher.disconnect();
        try {
          var view = box.querySelector('canvas');
          map = all[0].startMap(view, { sign: box.dataset.sign, labels: box.dataset, still: still, way: chosen, onLost: flat });
          view.classList.add('on');
        } catch (e) { flat(); }
      }, { rootMargin: '200px' }).observe(box);
    }).catch(flat);
  }
  if (document.readyState === 'complete') load(); else addEventListener('load', load);
})();

// 엑셀 파일이나 구글 시트에 적은 메뉴와 소식을 보여준다. 읽지 못하면 index.html 에 적힌 내용이 그대로 남는다.
(function () {
  if (!window.fetch) return;
  var last = '';
  // 시트에 적힌 글은 태그로 해석하지 않고 글자로만 넣는다.
  function add(parent, tag, text, name) {
    var el = document.createElement(tag);
    if (text) el.textContent = text;
    if (name) el.className = name;
    parent.appendChild(el);
    return el;
  }
  function drawMenu(items) {
    var box = document.querySelector('.bread');
    box.textContent = '';
    items.forEach(function (item) {
      var row = add(box, 'li');
      if (item.photo) {
        var img = add(row, 'img');
        img.alt = item.name; img.width = 640; img.height = 440; img.loading = 'lazy';
        img.onerror = function () { img.remove(); row.className = 'plain'; };
        img.src = 'bread-' + item.photo + '.jpg';
      } else row.className = 'plain';
      var words = add(row, 'div');
      if (item.time) add(words, 'span', item.time, 'at');
      add(words, 'h3', item.name);
      if (item.text) add(words, 'p', item.text);
      add(row, 'strong', item.soldout ? '품절' : /^[\d,]+$/.test(item.price) ? Number(item.price.replace(/,/g, '')).toLocaleString('ko-KR') + '원' : item.price);
    });
  }
  function drawNews(items) {
    var section = document.getElementById('news'), box = section.querySelector('.two > div'), notice = document.getElementById('notice'), top = null;
    box.textContent = ''; section.hidden = !items.length;
    document.querySelector('header nav a[href="#news"]').hidden = !items.length;
    items.forEach(function (item) {
      var one = add(box, 'details'), head = add(one, 'summary', item.title);
      if (item.date) add(head, 'span', item.date);
      if (item.text) add(one, 'p', item.text);
      if (item.top && !top) top = { title: item.title, one: one };
    });
    notice.hidden = !top;
    if (top) { notice.textContent = top.title; notice.onclick = function () { top.one.open = true; }; }
  }
  function draw(data) {
    var now = JSON.stringify([data.menu, data.news]);
    if (now !== last) { last = now; if (data.menu) drawMenu(data.menu); if (data.news) drawNews(data.news); }
    return data;
  }
  function read(url) { return fetch(url, { cache: 'no-store' }).then(function (r) { return r.json(); }).then(draw); }
  // 읽어 둔 내용을 먼저 보여준다. 구글 시트를 쓰고 1분이 지난 것이면 시트를 다시 읽는다.
  read('content.php').then(function (data) { if (data.more) return read('content.php?refresh=1'); }).catch(function () {});
})();
