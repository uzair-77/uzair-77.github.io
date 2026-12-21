(function () {
  // Selected work: tabs over the part-number rail
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.part'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('.panel'));
  var rail = document.querySelector('.rail');

  function show(i, focus) {
    tabs.forEach(function (t, j) {
      var on = i === j;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      panels[j].hidden = !on;
    });
    if (focus) tabs[i].focus();
    tabs[i].scrollIntoView({ block: 'nearest', inline: 'nearest' });
    if (history.replaceState) history.replaceState(null, '', '#' + panels[i].id);
  }

  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { show(i, false); });
    t.addEventListener('keydown', function (ev) {
      var n = tabs.length, k = ev.key;
      if (k === 'ArrowRight') { ev.preventDefault(); show((i + 1) % n, true); }
      if (k === 'ArrowLeft') { ev.preventDefault(); show((i - 1 + n) % n, true); }
      if (k === 'Home') { ev.preventDefault(); show(0, true); }
      if (k === 'End') { ev.preventDefault(); show(n - 1, true); }
    });
  });

  var start = 0;
  panels.forEach(function (p, i) { if (location.hash === '#' + p.id) start = i; });
  panels.forEach(function (p, i) { p.hidden = i !== start; });
  if (tabs.length) {
    tabs.forEach(function (t, j) { t.setAttribute('aria-selected', j === start ? 'true' : 'false'); t.tabIndex = j === start ? 0 : -1; });
  }

  function step(dir) { rail.scrollBy({ left: dir * rail.clientWidth * 0.8, behavior: 'smooth' }); }
  var prev = document.querySelector('.rail-nav .prev'), next = document.querySelector('.rail-nav .next');
  if (prev) prev.addEventListener('click', function () { step(-1); });
  if (next) next.addEventListener('click', function () { step(1); });

  // More projects: filter by field
  var buttons = Array.prototype.slice.call(document.querySelectorAll('.filters button'));
  var rows = Array.prototype.slice.call(document.querySelectorAll('.archive .row'));
  var count = document.querySelector('.archive .count');

  function filter(f) {
    var shown = 0;
    rows.forEach(function (r) {
      var on = f === 'all' || r.getAttribute('data-tags').split(' ').indexOf(f) > -1;
      r.hidden = !on;
      if (on) shown++;
    });
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-f') === f ? 'true' : 'false'); });
    if (count) count.textContent = 'Showing ' + shown + ' of ' + rows.length + '.';
  }
  buttons.forEach(function (b) { b.addEventListener('click', function () { filter(b.getAttribute('data-f')); }); });
  filter('all');
})();
