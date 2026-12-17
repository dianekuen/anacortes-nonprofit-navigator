// Anacortes Nonprofit Navigator — shared page behavior
(function () {
  var root = document.documentElement;
  root.classList.remove('no-js');
  root.classList.add('js');

  // Mobile menu
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('site-nav');
  if (btn && nav) {
    var setMenu = function (open) {
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      nav.classList.toggle('is-open', open);
    };
    btn.addEventListener('click', function () {
      setMenu(btn.getAttribute('aria-expanded') !== 'true');
    });
    // a tap or click anywhere outside the menu closes it
    // (pointerdown, because iPhones don't send clicks on plain page areas to the document)
    document.addEventListener('pointerdown', function (e) {
      if (nav.classList.contains('is-open') && !nav.contains(e.target) && !btn.contains(e.target)) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        setMenu(false);
        btn.focus();
      }
    });
  }

  // Header shadow once the page scrolls
  var header = document.querySelector('.site-header');
  if (header) {
    // Shrink to a slim bar after a real scroll; small gap avoids flicker as the header changes height
    var scrolled = false;
    var onScroll = function () {
      var y = window.scrollY || 0;
      if (!scrolled && y > 140) { scrolled = true; header.classList.add('is-scrolled'); }
      else if (scrolled && y < 20) { scrolled = false; header.classList.remove('is-scrolled'); }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Home page checklist: each checked item shows how I can help (selections stay on the page)
  var boxes = Array.prototype.slice.call(document.querySelectorAll('.todo input'));
  var answer = document.getElementById('todo-answer');
  if (boxes.length && answer) {
    var empty = answer.innerHTML;
    var tips = {
      assess: ['I\u2019ll look at how everything fits together and give you a plan your board can act on.', 'services.html#assess', 'Find out what to fix first'],
      software: ['I\u2019ll compare the options in plain language, so you choose one that fits your team and budget.', 'services.html#software', 'Choose software that fits'],
      accounts: ['I\u2019ll help put access back in your organization\u2019s hands and make sure someone can step in.', 'services.html#systems', 'Get control of our accounts'],
      board: ['I\u2019ll clean up the records behind your reports and build one you can run again next month.', 'services.html#data', 'Get reports you can trust'],
      gifts: ['I\u2019ll trace how gifts reach your database, so every one is recorded and thanked on time.', 'services.html#fundraising', 'Record every gift'],
      web: ['I\u2019ll help your team post the next event themselves.', 'services.html#web', 'Make our site easier to update']
    };
    var esc = function (t) { var d = document.createElement('div'); d.textContent = t; return d.innerHTML; };
    var link = function (href, text) { return '<a class="link-arrow" href="' + href + '">' + esc(text) + '</a>'; };
    // each checked item shows its own suggestion right under it
    boxes.forEach(function (b) {
      var tip = document.createElement('div');
      tip.className = 'todo-tip';
      tip.setAttribute('aria-live', 'polite');
      b.closest('.todo').insertAdjacentElement('afterend', tip);
      b.tip = tip;
    });
    var render = function () {
      boxes.forEach(function (b) {
        var t = tips[b.value];
        b.tip.innerHTML = b.checked && t ? '<p>' + esc(t[0]) + '</p>' + link(t[1], t[2]) : '';
      });
      var n = boxes.filter(function (b) { return b.checked; }).length;
      // three or more: suggest starting with the free assessment, on its own at the bottom
      answer.innerHTML = n >= 3
        ? '<div class="todo-cta"><p><strong>A few of these may have the same cause. Let\u2019s figure out what to tackle first.</strong></p>' +
          '<a class="btn btn-primary" href="https://calendar.app.google/pLgEQzZCpTb8WZA29">Book a free assessment</a></div>'
        : empty;
    };
    boxes.forEach(function (b) { b.addEventListener('change', render); });
  }

  // Share by email: build a mailto that includes the full address of a page on this site
  Array.prototype.slice.call(document.querySelectorAll('a[data-share]')).forEach(function (a) {
    var url = new URL(a.getAttribute('data-share'), location.href).href;
    var pdf = a.getAttribute('data-pdf');
    var links = pdf
      ? 'Printable PDF: ' + new URL(pdf, location.href).href + '\nWeb version: ' + url
      : url;
    a.href = 'mailto:?subject=' + encodeURIComponent(a.getAttribute('data-subject') || '') +
      '&body=' + encodeURIComponent((a.getAttribute('data-body') || '') + '\n\n' + links);
  });

  // Services: each card opens to show the full service (everything shows if scripts are off)
  var svcList = document.querySelector('.svc-items');
  if (svcList) {
    svcList.parentNode.classList.add('js-acc');
    var cards = Array.prototype.slice.call(svcList.querySelectorAll('.svc'));
    var setOpen = function (card, on) {
      card.classList.toggle('is-open', on);
      card.querySelector('.svc-toggle').setAttribute('aria-expanded', on ? 'true' : 'false');
      card.querySelector('.svc-body').inert = !on;
    };
    cards.forEach(function (card) {
      var id = card.id;
      var main = card.querySelector('.svc-main');
      var detail = card.querySelector('.svc-detail');
      var title = main.querySelector('h2');
      var lead = main.querySelector('.lead');
      var eyebrow = main.querySelector('.eyebrow');
      // header: icon, situation, service name, a two-line preview and a plus button
      var head = document.createElement('h2');
      head.className = 'svc-head';
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'svc-toggle';
      btn.id = 'svc-btn-' + id;
      btn.setAttribute('aria-controls', 'svc-body-' + id);
      var icon = main.querySelector('.card-icon');
      if (icon) btn.appendChild(icon);
      var text = document.createElement('span');
      text.innerHTML = '<span class="svc-label"></span><span class="svc-name"></span><span class="svc-teaser"></span>';
      text.querySelector('.svc-label').textContent = card.getAttribute('data-label') || '';
      text.querySelector('.svc-name').textContent = title.textContent;
      text.querySelector('.svc-teaser').textContent = lead ? lead.textContent : '';
      btn.appendChild(text);
      var plus = document.createElement('span');
      plus.className = 'svc-plus';
      plus.setAttribute('aria-hidden', 'true');
      btn.appendChild(plus);
      head.appendChild(btn);
      title.remove();
      if (eyebrow) eyebrow.remove();
      // body: wraps the existing content so it can slide open
      var body = document.createElement('div');
      body.className = 'svc-body';
      body.id = 'svc-body-' + id;
      body.setAttribute('role', 'region');
      body.setAttribute('aria-labelledby', btn.id);
      body.innerHTML = '<div class="svc-clip"><div class="svc-grid"></div></div>';
      var grid = body.querySelector('.svc-grid');
      grid.appendChild(main);
      grid.appendChild(detail);
      card.appendChild(head);
      card.appendChild(body);
      setOpen(card, false);
      btn.addEventListener('click', function () {
        var opening = !card.classList.contains('is-open');
        cards.forEach(function (c) { if (c !== card) setOpen(c, false); });
        setOpen(card, opening);
        history.replaceState(null, '', opening ? '#' + id : location.pathname);
        if (opening) setTimeout(function () { reveal(card); }, 320);
      });
    });
    // bring an opened card's header into view if it ended up off screen
    var reveal = function (card) {
      var top = card.getBoundingClientRect().top;
      var head = header ? header.offsetHeight : 0;
      if (top < head + 10 || top > window.innerHeight * 0.5) {
        window.scrollTo({ top: window.scrollY + top - head - 20, behavior: 'smooth' });
      }
    };
    var openFromHash = function () {
      var card = document.getElementById(location.hash.slice(1));
      if (!card || cards.indexOf(card) < 0) return;
      cards.forEach(function (c) { setOpen(c, c === card); });
      setTimeout(function () { reveal(card); }, 50);
    };
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
  }

  // Footer year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
