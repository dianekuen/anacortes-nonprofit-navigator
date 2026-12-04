/* The Waypoint: small helpers for the newsletter pages
   - Waypoint home: filter issues by topic (works with links like waypoint/#fundraising)
   - Articles: highlight the current section in "In this issue", copy-link button
   - Subscribe boxes: fallback button if the beehiiv form can't load */
(function () {
  // ---------- topic filter on the Waypoint home page ----------
  var btns = Array.prototype.slice.call(document.querySelectorAll('.wpi-filters button'));
  var items = Array.prototype.slice.call(document.querySelectorAll('#wpi-grid > li'));
  var out = document.getElementById('wpi-showing');
  if (btns.length && items.length) {
    var names = {};
    btns.forEach(function (b) { names[b.dataset.f] = b.firstChild.textContent.trim(); });
    var total = items.length;
    var show = function (f) {
      if (!names[f]) f = 'all';
      btns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.f === f)); });
      var n = 0;
      items.forEach(function (li) {
        var on = f === 'all' || li.dataset.topics.split(' ').indexOf(f) > -1;
        li.hidden = !on;
        if (on) n++;
      });
      if (out) {
        out.textContent = f === 'all'
          ? 'Showing all ' + total + ' issues, newest first.'
          : 'Showing ' + n + ' ' + (n === 1 ? 'issue' : 'issues') + ' about ' + names[f] + ', newest first.';
      }
    };
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        show(b.dataset.f);
        try { history.replaceState(null, '', b.dataset.f === 'all' ? location.pathname : '#' + b.dataset.f); } catch (e) {}
      });
    });
    window.addEventListener('hashchange', function () { show(location.hash.slice(1)); });
    show(location.hash.slice(1));
  }

  // ---------- "In this issue": mark the section being read ----------
  var toc = Array.prototype.slice.call(document.querySelectorAll('.wp-toc a'));
  if (toc.length && 'IntersectionObserver' in window) {
    var heads = toc.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); }).filter(Boolean);
    var mark = function (id) {
      toc.forEach(function (a) {
        if (a.getAttribute('href') === '#' + id) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    };
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) mark(e.target.id); });
    }, { rootMargin: '-20% 0px -70% 0px' });
    heads.forEach(function (h) { spy.observe(h); });
  }

  // ---------- subscribe form: show a plain button if the beehiiv form doesn't load ----------
  var embeds = Array.prototype.slice.call(document.querySelectorAll('.wp-embed'));
  if (embeds.length) {
    setTimeout(function () {
      embeds.forEach(function (box) {
        var loaded = box.querySelector('iframe, form, [class*="beehiiv"], [id*="beehiiv"]');
        var fb = box.querySelector('.wp-embed-fallback');
        if (!loaded && fb) fb.hidden = false;
      });
    }, 5000);
  }

  // ---------- copy link ----------
  var copy = document.querySelector('[data-copy-link]');
  if (copy) {
    var note = document.querySelector('.wp-copied');
    copy.addEventListener('click', function () {
      var url = location.href.split('#')[0];
      var done = function () { if (note) note.textContent = 'Link copied'; };
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, function () { if (note) note.textContent = url; });
      else if (note) note.textContent = url;
    });
  }
})();
