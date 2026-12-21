// Operations health check. Answers stay in the browser; nothing is saved or sent.
(function () {
  var areas = [
    { name: 'Access and security', step: 'List every critical account and who can get in. Add a second admin to each, and turn on multi-factor authentication (MFA) for email first.' },
    { name: 'Data and reporting', step: 'Pick one home for donor and contact data and start merging the spreadsheets into it. Then build one standard report you can run in minutes.' },
    { name: 'Files and processes', step: 'Move shared files out of personal accounts into shared drives, and write down your two most important processes.' },
    { name: 'Website', step: 'Make sure at least two people can update the site, and test your donate button on a phone this week.' }
  ];
  var tips = [
    'Add a second admin to your email, website and donor database. Bank access is different: follow your financial controls, with signers set by the board.',
    'Set up a password manager with a shared vault for organization logins, and move shared passwords into it.',
    'Turn on multi-factor authentication (MFA) for email first, then the website and donor database.',
    'Write a one-page checklist of every account to close or change when someone leaves.',
    'Pick one home for donor and contact data, and start merging the spreadsheets into it.',
    'Build one standard donor report you can run in minutes, and save it so anyone can rerun it.',
    'Move shared files out of personal accounts into a shared drive with a simple folder structure.',
    'Write down your two most important processes so someone else could step in.',
    'Confirm backups run automatically, then try restoring one file.',
    'Make sure two people can update the site, and test your donate button on a phone this week.'
  ];
  var reads = [
    ['Don\u2019t Get Locked Out', 'waypoint/don-t-get-locked-out/'],
    ['Stewardship of Everyday Donors', 'waypoint/stewardship-of-everyday-donors/'],
    ['The Hidden Cost of \u201cSet It and Forget It\u201d', 'waypoint/the-hidden-cost-of-set-it-and-forget-it/'],
    ['Three Clicks to the Center', 'waypoint/three-clicks-to-the-center/']
  ];
  var qArea = [0, 0, 0, 0, 1, 1, 2, 2, 2, 3];
  var a = qArea.map(function () { return null; });
  var opts = Array.prototype.slice.call(document.querySelectorAll('.opt'));
  function $(id) { return document.getElementById(id); }
  function update() {
    opts.forEach(function (b) { b.setAttribute('aria-pressed', a[+b.dataset.q] === +b.dataset.v ? 'true' : 'false'); });
    var answered = a.filter(function (x) { return x !== null; }).length;
    $('hc-count').textContent = answered === a.length ? 'all done! results below' : answered + ' of 10 answered';
    Array.prototype.slice.call(document.querySelectorAll('.hq')).forEach(function (li, i) { li.classList.toggle('is-answered', a[i] !== null); });
    // move the gold dot along the route
    var path = $('hc-path');
    if (path && path.getTotalLength) {
      var pt = path.getPointAtLength(path.getTotalLength() * answered / a.length);
      $('hc-dot').setAttribute('cx', pt.x); $('hc-dot').setAttribute('cy', pt.y);
      $('hc-clip-rect').setAttribute('width', pt.x);
    }
    var done = answered === a.length;
    $('hc-pending').hidden = done;
    $('hc-results').hidden = !done;
    if (!done) return;
    var score = a.reduce(function (s, x) { return s + (x || 0); }, 0);
    var pcts = areas.map(function (ar, k) {
      var idx = []; qArea.forEach(function (q, i) { if (q === k) idx.push(i); });
      var got = idx.reduce(function (s, i) { return s + (a[i] || 0); }, 0);
      return { k: k, pct: Math.round((got / (idx.length * 2)) * 100) };
    });
    var fills = document.querySelectorAll('.hc-fill'), pcEls = document.querySelectorAll('.hc-pct');
    pcts.forEach(function (p, i) { fills[i].style.width = p.pct + '%'; pcEls[i].textContent = p.pct + '%'; });
    // up to three tips from the answers: "Not yet" (0) first, then "Sometimes" (1), in question order
    var gaps = [];
    [0, 1].forEach(function (v) { a.forEach(function (x, i) { if (x === v) gaps.push(i); }); });
    var steps = gaps.length ? gaps.slice(0, 3).map(function (i) { return [areas[qArea[i]].name, tips[i]]; })
      : [['Keep it up', 'Schedule a yearly check-up so your systems stay this healthy as your team and tools change.']];
    // point to a Waypoint issue for the weakest area
    var weakest = pcts.slice().sort(function (x, y) { return x.pct - y.pct; })[0];
    var link = $('hc-read-link');
    if (link && weakest.pct < 100) { link.textContent = reads[weakest.k][0]; link.href = reads[weakest.k][1]; $('hc-read').hidden = false; }
    else if (link) { $('hc-read').hidden = true; }
    var ol = $('hc-steps'); ol.innerHTML = '';
    steps.forEach(function (s) {
      var li = document.createElement('li'); var st = document.createElement('strong');
      st.textContent = s[0] + ':'; li.appendChild(st); li.appendChild(document.createTextNode(' ' + s[1])); ol.appendChild(li);
    });
    var t, d;
    if (score >= 16) { t = 'Steady course'; d = 'Your foundations are solid. A regular review keeps them that way, and small improvements can free up even more time.'; }
    else if (score >= 9) { t = 'Some weather ahead'; d = 'You have good pieces in place and a few gaps that could cause trouble. Fixing them now is easier and cheaper than fixing them in a crisis.'; }
    else { t = 'Time to chart a new course'; d = 'Several of the basics need attention. That is very common for small teams, and very fixable, one step at a time.'; }
    // each answer is worth 0, 1 or 2 points (20 in all); show it as a percent so it reads naturally
    $('hc-score').textContent = Math.round(score / 20 * 100) + '%';
    $('hc-band').textContent = t;
    $('hc-bandtext').textContent = d;
  }
  // keep the progress route just under the sticky site header
  var bar = document.querySelector('.hc-progress'), head = document.querySelector('.site-header');
  function place() { if (bar && head) bar.style.top = head.offsetHeight + 'px'; }
  window.addEventListener('resize', place); place();
  opts.forEach(function (b) { b.addEventListener('click', function () { a[+b.dataset.q] = +b.dataset.v; update(); }); });
  $('hc-reset').addEventListener('click', function () { a = a.map(function () { return null; }); update(); window.scrollTo(0, 0); });
  // An answer picked on the resources page arrives as ?q1=0, 1 or 2
  var pre = new URLSearchParams(location.search).get('q1');
  if (pre === '0' || pre === '1' || pre === '2') a[0] = +pre;
  update();
})();
