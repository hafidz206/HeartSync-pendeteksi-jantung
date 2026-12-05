/* =====================================================================
   HEARTSYNC LOADER CONTROLLER
   ===================================================================== */
(function () {
  var MIN_TIME = 2600;
  var CYCLE = 4200;
  var HOLD_FROM = 0;
  var HOLD_TO = 4200;
  var MAX_WAIT = 2600;

  var MARKUP = '<div class="hs-logo"><svg class="m" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
    '<path class="r" style="--i:0" d="M12 20.7S3.6 15.9 3.6 9.6A4.6 4.6 0 0 1 12 7.2a4.6 4.6 0 0 1 8.4 2.4C20.4 15.9 12 20.7 12 20.7Z"/>' +
    '<path class="r" style="--i:1" d="M12 20.7S3.6 15.9 3.6 9.6A4.6 4.6 0 0 1 12 7.2a4.6 4.6 0 0 1 8.4 2.4C20.4 15.9 12 20.7 12 20.7Z"/>' +
    '<path class="r" style="--i:2" d="M12 20.7S3.6 15.9 3.6 9.6A4.6 4.6 0 0 1 12 7.2a4.6 4.6 0 0 1 8.4 2.4C20.4 15.9 12 20.7 12 20.7Z"/>' +
    '<path class="core" d="M12 20.7S3.6 15.9 3.6 9.6A4.6 4.6 0 0 1 12 7.2a4.6 4.6 0 0 1 8.4 2.4C20.4 15.9 12 20.7 12 20.7Z"/>' +
    '<path class="pulse" d="M7.4 12.6h2.3l1.3-2.1 1.9 3.8 1.2-1.7h2.5"/>' +
    '</svg></div>';

  var el = document.getElementById('hs-loader');
  if (!el) {
    el = document.createElement('div');
    el.id = 'hs-loader';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    el.setAttribute('aria-label', 'Memuat HeartSync');
    el.innerHTML = MARKUP;
    document.body.insertBefore(el, document.body.firstChild);
  }

  var startedAt = 0;
  var ready = false;
  var forceDone = false;
  var tick = null;

  function check() {
    var elapsed = Date.now() - startedAt;
    if (!(ready || forceDone)) return;
    if (!forceDone && elapsed < MIN_TIME) return;
    var phase = elapsed % CYCLE;
    if ((phase >= HOLD_FROM && phase <= HOLD_TO) || forceDone || elapsed > MIN_TIME + MAX_WAIT) {
      stop();
      hide();
    }
  }

  function begin() {
    clearInterval(tick);
    tick = setInterval(check, 100);
  }

  function stop() {
    clearInterval(tick);
    tick = null;
  }

  function restartLogo() {
    var old = el.querySelector('.hs-logo');
    if (old && old.parentNode) {
      old.parentNode.replaceChild(old.cloneNode(true), old);
    }
  }

  function start() {
    ready = false;
    forceDone = false;
    restartLogo();
    el.classList.remove('is-hidden');
    document.documentElement.style.overflow = 'hidden';
    startedAt = Date.now();
    begin();
  }

  function hide() {
    el.classList.add('is-hidden');
    document.documentElement.style.overflow = '';
  }

  document.addEventListener('visibilitychange', function () {
    if (el.classList.contains('is-hidden')) return;
    if (document.hidden) stop();
    else begin();
  });

  window.HeartSyncLoader = {
    show: function (autoDoneAfter) {
      start();
      if (autoDoneAfter) {
        setTimeout(function () { ready = true; }, autoDoneAfter);
      }
    },
    done: function () { ready = true; },
    hide: function () { forceDone = true; }
  };

  start();
  if (document.readyState === 'complete') ready = true;
  else window.addEventListener('load', function () { ready = true; });
  setTimeout(function () { forceDone = true; }, 10000);
})();
