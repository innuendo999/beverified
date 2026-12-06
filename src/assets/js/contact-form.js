// Claim profile / placement dialog. Progressive enhancement: buttons with data-form keep a mailto href.
// Turnstile is loaded only when the dialog opens, so no third-party script runs on normal page views.
(function () {
  'use strict';
  var d = document.getElementById('bv-contact');
  if (!d || typeof d.showModal !== 'function') return;
  var f = d.querySelector('form'), err = d.querySelector('[data-cf-err]'), send = d.querySelector('[data-cf-send]');
  var done = d.querySelector('[data-cf-done]'), tsBox = d.querySelector('[data-cf-turnstile]');
  var provider = '', widget = null, token = '';
  var TEXT = {
    claim: ['Correct a fact', 'Tell us what to correct and link the source. We reply from support@beverified.org.', 'What should change, with a link to the source'],
    placement: ['Sponsored placement', 'Tell us the slot, the pages and the dates. Payment never changes scores or ranking order.', 'Which slot, which pages, which dates']
  };
  function topic(t) {
    var x = TEXT[t] || TEXT.claim;
    d.querySelector('#cf-title').textContent = x[0];
    d.querySelector('[data-cf-lede]').textContent = x[1];
    f.message.placeholder = x[2];
    var full = d.querySelector('[data-cf-full]'); if (full) full.hidden = t === 'placement';
  }
  function turnstile() {
    if (widget !== null || !tsBox) return;
    var render = function () {
      widget = window.turnstile.render(tsBox, { sitekey: d.dataset.cfSitekey, size: 'flexible', theme: 'light', language: 'en', callback: function (t) { token = t; }, 'expired-callback': function () { token = ''; } });
    };
    if (window.turnstile) return render();
    window.bvTsReady = render;
    var s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=bvTsReady';
    s.async = true; document.head.appendChild(s);
    widget = 0;
  }
  function open(t, p) {
    provider = p || '';
    f.hidden = false; done.hidden = true; err.textContent = '';
    var r = f.querySelector('input[name=topic][value="' + (t === 'placement' ? 'placement' : 'claim') + '"]'); if (r) r.checked = true;
    topic(r ? r.value : 'claim');
    d.showModal(); turnstile();
    setTimeout(function () { f.first_name.focus(); }, 30);
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-form]');
    if (!b) return;
    e.preventDefault(); open(b.dataset.form, b.dataset.provider);
  });
  d.addEventListener('click', function (e) {
    if (e.target.closest('[data-cf-close]') || e.target === d) d.close();
  });
  f.addEventListener('change', function (e) { if (e.target.name === 'topic') topic(e.target.value); });
  f.addEventListener('submit', function (e) {
    e.preventDefault(); err.textContent = '';
    if (!f.checkValidity()) { err.textContent = 'Please fill in every field and tick the box.'; var bad = f.querySelector(':invalid'); if (bad) bad.focus(); return; }
    if (!token) { err.textContent = 'Please wait for the spam check to finish.'; return; }
    send.disabled = true; send.textContent = 'Sending…';
    var body = {
      topic: f.topic.value, first_name: f.first_name.value, last_name: f.last_name.value, company: f.company.value,
      email: f.email.value, message: f.message.value, website: f.website.value, consent: f.consent.checked,
      provider: provider, page: location.href.split('#')[0], turnstile: token
    };
    fetch(d.dataset.cfEndpoint, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (x) {
        if (!x.ok) throw new Error(x.j.error || 'Something went wrong.');
        f.reset(); f.hidden = true; done.hidden = false;
      })
      .catch(function (ex) { err.textContent = (ex.message || 'Something went wrong.') + ' You can also email support@beverified.org.'; })
      .then(function () {
        send.disabled = false; send.textContent = 'Send'; token = '';
        if (window.turnstile && widget) window.turnstile.reset(widget);
      });
  });
})();
