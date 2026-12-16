/* Treaty — сайт. Единственный скрипт: живой щит на главной и переключатель языка (якорь сохраняется).
   Без скрипта щит просто стоит картинкой, переключатель ведёт на ту же страницу без якоря. */
(function () {
  'use strict';
  var RU = (document.documentElement.lang || '').slice(0, 2) === 'ru';
  // Тексты щита: русский — по ru/glossary.md («Открыть · 5 мин», «Другое время», «Закрыть сейчас»)
  var T = RU ? {
    wallet: function (n) { return 'В кошельке ' + n + ' мин.'; },
    open: function (p) { return 'Открыть · ' + p + ' мин'; },
    other: 'Другое время', close: 'Закрыть', earn: 'Заработать минуты', cancel: 'Отмена',
    min: function (p) { return p + ' мин'; },
    back: function (n) { return n + ' мин вернулись в кошелёк. Приложения снова закрыты.'; },
    up: 'Время вышло. Приложения снова закрыты.',
    earned: '+15 мин. Пройти 6 000 шагов.',
    opened: function (p) { return 'Открыто на ' + p + ' мин.'; }
  } : {
    wallet: function (n) { return 'You have ' + n + ' min in your wallet.'; },
    open: function (p) { return 'Open for ' + p + ' min'; },
    other: 'Other time', close: 'Close', earn: 'Earn minutes', cancel: 'Cancel',
    min: function (p) { return p + ' min'; },
    back: function (n) { return n + ' min back in your wallet. Apps are locked again.'; },
    up: 'Time’s up. Apps are locked again.',
    earned: '+15 min earned. Walk 6,000 steps.',
    opened: function (p) { return 'Apps open for ' + p + ' min.'; }
  };
  var PORTIONS = [5, 10, 15, 30];
  var START_WALLET = 15;

  function setup(root) {
    var wallet = START_WALLET;
    var portion = 5;
    var timer = null;
    var openBtn = root.querySelector('.open');
    var otherBtn = root.querySelector('.other');
    var menu = root.querySelector('.menu');
    var sub = root.querySelector('.wallet-line');
    var big = root.querySelector('.opened .big');
    var lockNow = root.querySelector('.lock-now');
    var live = root.querySelector('.live');
    if (!openBtn || !otherBtn || !menu || !sub || !big || !lockNow) return;

    function say(text) { if (live) live.textContent = text; }

    // Как в ядре приложения (ShieldPortion.offer): порции не больше кошелька; меньше 5 — щит «Earn minutes»;
    // главная кнопка — последняя выбранная порция, если хватает минут, иначе наибольшая; без меню вторая кнопка — «Close».
    function available() { return PORTIONS.filter(function (p) { return p <= wallet; }); }
    function menuItems() { return available().filter(function (p) { return p !== portion; }); }

    function render() {
      var avail = available();
      sub.textContent = T.wallet(wallet);
      if (!avail.length) { openBtn.textContent = T.earn; otherBtn.textContent = T.close; return; }
      if (avail.indexOf(portion) < 0) portion = avail[avail.length - 1];
      openBtn.textContent = T.open(portion);
      otherBtn.textContent = menuItems().length ? T.other : T.close;
    }

    function closeMenu() { root.classList.remove('menu-open'); otherBtn.setAttribute('aria-expanded', 'false'); }

    function openMenu() {
      menu.innerHTML = '';
      menuItems().forEach(function (p) {
        var b = document.createElement('button');
        b.type = 'button';
        b.textContent = T.min(p);
        b.addEventListener('click', function () { portion = p; closeMenu(); start(); });
        menu.appendChild(b);
      });
      var c = document.createElement('button');
      c.type = 'button'; c.className = 'cancel'; c.textContent = T.cancel;
      c.addEventListener('click', closeMenu);
      menu.appendChild(c);
      root.classList.add('menu-open');
      otherBtn.setAttribute('aria-expanded', 'true');
      menu.firstChild.focus();
    }

    function finish(left) {
      clearInterval(timer); timer = null;
      root.classList.remove('is-open');
      if (left > 0) { wallet += left; say(T.back(left)); }
      else say(T.up);
      render();
      openBtn.focus();
    }

    function start() {
      if (timer) return;
      if (!available().length) {               // «Earn minutes»: в приложении открывается Treaty, здесь — просто начисляем
        wallet += 15; render(); say(T.earned); return;
      }
      var opened = portion;
      wallet -= portion;
      render();
      var secs = opened * 60;
      closeMenu();
      root.classList.add('is-open');
      say(T.opened(opened));
      function tick() {
        var m = Math.floor(secs / 60), s = secs % 60;
        big.textContent = m + ':' + (s < 10 ? '0' : '') + s;
      }
      tick();
      timer = setInterval(function () {   // демо: 1 секунда = 1 минута
        secs -= 6;
        if (secs <= 0) { finish(0); return; }
        tick();
      }, 100);
      lockNow.onclick = function () { finish(Math.floor(secs / 60)); };
      lockNow.focus();
    }

    openBtn.addEventListener('click', start);
    otherBtn.addEventListener('click', function () {
      if (root.classList.contains('menu-open') || !menuItems().length) closeMenu(); else openMenu();
    });
    root.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
    render();
  }

  var shields = document.querySelectorAll('[data-shield-demo]');
  for (var i = 0; i < shields.length; i++) setup(shields[i]);

  // Переключатель «EN · RU»: та же страница на другом языке, якорь (#free, #unlock…) переносим — id в обоих языках одинаковые
  var switches = document.querySelectorAll('.lang a[hreflang]');
  for (var j = 0; j < switches.length; j++) {
    switches[j].addEventListener('click', function (e) {
      var h = location.hash;
      if (h && h.length > 1 && this.getAttribute('href').indexOf('#') < 0) { e.preventDefault(); location.href = this.href + h; }
    });
  }
})();
