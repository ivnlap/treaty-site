/* Treaty — сайт. Единственный скрипт: живой щит на главной.
   Без скрипта щит просто стоит картинкой, страница работает целиком. */
(function () {
  'use strict';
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
      sub.textContent = 'You have ' + wallet + ' min in your wallet.';
      if (!avail.length) { openBtn.textContent = 'Earn minutes'; otherBtn.textContent = 'Close'; return; }
      if (avail.indexOf(portion) < 0) portion = avail[avail.length - 1];
      openBtn.textContent = 'Open for ' + portion + ' min';
      otherBtn.textContent = menuItems().length ? 'Other time' : 'Close';
    }

    function closeMenu() { root.classList.remove('menu-open'); otherBtn.setAttribute('aria-expanded', 'false'); }

    function openMenu() {
      menu.innerHTML = '';
      menuItems().forEach(function (p) {
        var b = document.createElement('button');
        b.type = 'button';
        b.textContent = p + ' min';
        b.addEventListener('click', function () { portion = p; closeMenu(); start(); });
        menu.appendChild(b);
      });
      var c = document.createElement('button');
      c.type = 'button'; c.className = 'cancel'; c.textContent = 'Cancel';
      c.addEventListener('click', closeMenu);
      menu.appendChild(c);
      root.classList.add('menu-open');
      otherBtn.setAttribute('aria-expanded', 'true');
      menu.firstChild.focus();
    }

    function finish(left) {
      clearInterval(timer); timer = null;
      root.classList.remove('is-open');
      if (left > 0) { wallet += left; say(left + ' min back in your wallet. Apps are locked again.'); }
      else say('Time’s up. Apps are locked again.');
      render();
      openBtn.focus();
    }

    function start() {
      if (timer) return;
      if (!available().length) {               // «Earn minutes»: в приложении открывается Treaty, здесь — просто начисляем
        wallet += 15; render(); say('+15 min earned. Walk 6,000 steps.'); return;
      }
      var opened = portion;
      wallet -= portion;
      render();
      var secs = opened * 60;
      closeMenu();
      root.classList.add('is-open');
      say('Apps open for ' + opened + ' min.');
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
})();
