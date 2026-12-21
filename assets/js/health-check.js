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
  // all ten answers are "Yes": nothing to fix, so suggest upkeep instead
  var upkeep = [
    ['Once a year', 'Take this check again, and review who has access to every critical account.'],
    ['When someone joins or leaves', 'Use it as a test. See if your checklists and written processes still match how the work gets done.'],
    ['Before you add a new tool', 'Decide who will manage it, who the second admin is and where its data will live.']
  ];
  // one leadership-meeting question per check question, used in the printed results
  var talk = [
    'If the person who manages our key accounts were out for a month, who else could get in?',
    'Where do our shared passwords live today, and who can see them?',
    'Which of our key accounts still don\u2019t have multi-factor authentication (MFA)?',
    'When the last person left, how did we make sure their access was removed?',
    'How many places do we keep donor and contact information, and which one do we trust?',
    'How long did our last donor or impact report take, and what slowed it down?',
    'Which important files are in someone\u2019s personal account right now?',
    'Which tasks depend on one person\u2019s memory?',
    'When did we last restore a file from a backup to be sure it works?',
    'Who can update our website, and when did we last test the donate button on a phone?'
  ];
  var talkUpkeep = [
    'What has changed this year in our team or tools that could affect these answers?',
    'Would everyone on our team answer these ten questions the same way?',
    'Which system or process still takes more time than it should?'
  ];
  var talkAlways = [
    'Who will own each next step, and when will we check on progress?',
    'What time, budget or outside help would we need?'
  ];
  var ctaText = $('hc-cta-text').textContent;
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
    document.body.classList.toggle('hc-done', done);
    if (!done) return;
    var score = a.reduce(function (s, x) { return s + (x || 0); }, 0);
    var pcts = areas.map(function (ar, k) {
      var idx = []; qArea.forEach(function (q, i) { if (q === k) idx.push(i); });
      var got = idx.reduce(function (s, i) { return s + (a[i] || 0); }, 0);
      return { k: k, pct: Math.round((got / (idx.length * 2)) * 100) };
    });
    var fills = document.querySelectorAll('.hc-fill'), pcEls = document.querySelectorAll('.hc-pct');
    // the bars appear twice: on the page and in the printed version
    fills.forEach(function (f, i) { var pct = pcts[i % pcts.length].pct + '%'; f.style.width = pct; pcEls[i].textContent = pct; });
    // up to three tips from the answers: "Not yet" (0) first, then "Sometimes" (1), in question order
    var gaps = [];
    [0, 1].forEach(function (v) { a.forEach(function (x, i) { if (x === v) gaps.push(i); }); });
    var perfect = !gaps.length;
    var steps = perfect ? upkeep : gaps.slice(0, 3).map(function (i) { return [areas[qArea[i]].name, tips[i]]; });
    // the heading matches how many steps are listed
    $('hc-steps-label').textContent = perfect ? 'keep it up' : 'start here';
    $('hc-steps-title').textContent = perfect ? 'Three ways to stay on course' : ['Your next step', 'Your top two next steps', 'Your top three next steps'][steps.length - 1];
    $('hc-cta-text').textContent = perfect
      ? 'Your basics are in good shape. If something else is on your mind, such as a new tool, a staff change or a process that takes too long, bring it to a free assessment of up to 90 minutes.'
      : ctaText;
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
    if (perfect) { t = 'Steady course'; d = 'You answered yes to all ten questions. That takes real work, and a regular review will help you keep it that way.'; }
    else if (score >= 16) { t = 'Steady course'; d = 'Your foundations are solid. A regular review keeps them that way, and small improvements can free up even more time.'; }
    else if (score >= 9) { t = 'Some weather ahead'; d = 'You have good pieces in place and a few gaps that could cause trouble. Fixing them now is easier and cheaper than fixing them in a crisis.'; }
    else { t = 'Time to chart a new course'; d = 'Several of the basics need attention. That is very common for small teams, and very fixable, one step at a time.'; }
    // each answer is worth 0, 1 or 2 points (20 in all); show it as a percent so it reads naturally
    $('hc-score').textContent = Math.round(score / 20 * 100) + '%';
    $('hc-score').classList.toggle('is-full', perfect);
    $('hc-band').textContent = t;
    $('hc-bandtext').textContent = d;
    // fill in the printed version
    $('hcp-score').textContent = $('hc-score').textContent;
    $('hcp-score').classList.toggle('is-full', perfect);
    $('hcp-band').textContent = t;
    $('hcp-bandtext').textContent = d;
    $('hcp-steps-title').textContent = $('hc-steps-title').textContent;
    $('hcp-steps').innerHTML = ol.innerHTML;
    var qs = $('hcp-qs'); qs.innerHTML = '';
    (perfect ? talkUpkeep : gaps.slice(0, 3).map(function (i) { return talk[i]; })).concat(talkAlways).forEach(function (q) {
      var li = document.createElement('li'); li.textContent = q; qs.appendChild(li);
    });
  }
  // keep the progress route just under the sticky site header
  var bar = document.querySelector('.hc-progress'), head = document.querySelector('.site-header');
  function place() { if (bar && head) bar.style.top = head.offsetHeight + 'px'; }
  window.addEventListener('resize', place); place();
  opts.forEach(function (b) { b.addEventListener('click', function () { a[+b.dataset.q] = +b.dataset.v; update(); }); });
  $('hc-reset').addEventListener('click', function () { a = a.map(function () { return null; }); update(); window.scrollTo(0, 0); });
  // Print or save as PDF: the browser's own print window does the work, so nothing leaves this page
  $('hc-print-btn').addEventListener('click', function () { window.print(); });
  var pageTitle = document.title;
  window.addEventListener('beforeprint', function () {
    if (!document.body.classList.contains('hc-done')) return;
    var now = new Date();
    $('hcp-date').textContent = now.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    document.title = 'Operations health check results';  // suggested file name for the PDF
  });
  window.addEventListener('afterprint', function () { document.title = pageTitle; });
  // An answer picked on the resources page arrives as ?q1=0, 1 or 2
  var pre = new URLSearchParams(location.search).get('q1');
  if (pre === '0' || pre === '1' || pre === '2') a[0] = +pre;
  update();
})();
