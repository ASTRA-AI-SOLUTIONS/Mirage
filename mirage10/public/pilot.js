(function () {
  'use strict';
  var TO = 'sarovarlakes@gmail.com';
  var SEGMENTS = ['BPO / trust & safety', 'KYC / fraud', 'Fact-check / newsroom'];
  var VOLUMES = ['<50 / month', '50–500 / month', '500+ / month', 'Not sure'];
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var form = document.getElementById('pilot-intake');
  if (!form) return;
  var $ = function (id) { return document.getElementById(id); };
  var clean = function (v, max) { return String(v || '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, max); };
  // ?segment=<slug> from the segment landing pages: fixed subject + preselected segment.
  var SEG_PARAM = {
    'kyc-fraud': { name: 'KYC / Fraud', option: 'KYC / fraud' },
    'trust-safety': { name: 'Trust & Safety', option: 'BPO / trust & safety' },
    'newsrooms': { name: 'Newsroom', option: 'Fact-check / newsroom' }
  };
  var segParam = null;
  try { segParam = SEG_PARAM[new URLSearchParams(window.location.search).get('segment')] || null; } catch (e) { segParam = null; }
  if (segParam) $('p-segment').value = segParam.option;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var err = $('p-error');
    err.textContent = '';
    if ($('p-website').value) { showSuccess(null); return; } // honeypot: silently drop bots
    var d = {
      name: clean($('p-name').value, 100),
      email: clean($('p-email').value, 200),
      org: clean($('p-org').value, 150),
      segment: clean($('p-segment').value, 40),
      volume: clean($('p-volume').value, 20) || 'Not sure'
    };
    var bad = [];
    if (!d.name) bad.push('name');
    if (!EMAIL_RE.test(d.email)) bad.push('a valid work email');
    if (!d.org) bad.push('organisation');
    if (SEGMENTS.indexOf(d.segment) < 0) bad.push('segment');
    if (VOLUMES.indexOf(d.volume) < 0) d.volume = 'Not sure';
    if (bad.length) {
      err.textContent = 'Please add ' + bad.join(', ') + '.';
      var first = { 'name': 'p-name', 'a valid work email': 'p-email', 'organisation': 'p-org', 'segment': 'p-segment' }[bad[0]];
      if (first) $(first).focus();
      return;
    }
    var subject = segParam ? '[Mirage pilot] ' + segParam.name : '[Mirage pilot] ' + d.org + ' — ' + d.segment;
    var body = [
      'Free 14-day pilot request (mirage12.vercel.app/pilot)',
      '',
      'Name: ' + d.name,
      'Work email: ' + d.email,
      'Organisation: ' + d.org,
      'Segment: ' + d.segment,
      'Expected clip volume: ' + d.volume,
      '',
      'Please reply with where to send my first clip.'
    ].join('\n');
    var mailto = 'mailto:' + TO + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    showSuccess({ subject: subject, body: body, mailto: mailto });
    window.location.href = mailto;
  });

  function showSuccess(r) {
    form.hidden = true;
    var s = $('pilot-success');
    s.hidden = false;
    if (r) {
      $('p-summary').textContent = 'Subject: ' + r.subject + '\n\n' + r.body;
      $('p-mail').href = r.mailto;
      $('p-gmail').href = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(TO) +
        '&su=' + encodeURIComponent(r.subject) + '&body=' + encodeURIComponent(r.body);
      $('p-copy').addEventListener('click', function () {
        var t = $('p-summary').textContent;
        if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { $('p-copy').textContent = 'Copied'; });
      });
    } else {
      $('p-summary').textContent = 'Thanks.';
    }
    s.focus();
  }
})();
