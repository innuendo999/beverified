// Provider submission page (/placement-options/submit/). Tabs Claim / Add, category questions, certificate rows,
// lazy Turnstile, JSON post to the desk Worker. The desk repeats every check that matters (domain, required fields).
(function () {
  'use strict';
  var f = document.getElementById('sf');
  if (!f) return;
  var $ = function (s, r) { return (r || f).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || f).querySelectorAll(s)); };
  var providers = []; try { providers = JSON.parse(document.getElementById('sf-data').textContent); } catch (e) {}
  var kind = 'claim', current = null, widget = null, token = '';
  var err = $('[data-sf-err]');
  var catName = {}; $$('fieldset[data-sf-cat]').forEach(function (c) { catName[c.dataset.sfCat] = $('legend', c).textContent; });

  function byName(v) { v = (v || '').trim().toLowerCase(); return providers.filter(function (p) { return p.name.toLowerCase() === v; })[0] || null; }
  function domainOf(e) { return (e.split('@')[1] || '').toLowerCase(); }
  function onDomain(email, dom) { var d = domainOf(email); return !!dom && (d === dom || d.slice(-(dom.length + 1)) === '.' + dom); }

  // Fields inside hidden blocks are disabled, so they are neither validated nor sent.
  function show(el, on) { el.hidden = !on; $$('input, select, textarea', el).forEach(function (i) { i.disabled = !on; }); }

  function cats() {
    if (kind === 'claim') return current ? [current.cat] : [];
    var main = f.main_category.value;
    var list = [main];
    $$('input[name=other_categories]').forEach(function (c) { if (c.checked && c.value !== main) list.push(c.value); });
    return list;
  }
  function refresh() {
    $$('[data-sf-only]', document).forEach(function (el) { show(el, el.dataset.sfOnly === kind); });
    $$('.sf-tab').forEach(function (t) { t.setAttribute('aria-selected', String(t.dataset.sfKind === kind)); });
    var cs = cats();
    var sec = $('fieldset[data-sf-cat]').parentNode;
    $$('fieldset[data-sf-cat]').forEach(function (c) { show(c, cs.indexOf(c.dataset.sfCat) >= 0); });
    cs.forEach(function (k) { var c = $('fieldset[data-sf-cat="' + k + '"]'); if (c) sec.appendChild(c); });
    $$('fieldset[data-sf-cat] legend.sf-catname').forEach(function (l) { l.hidden = cs.length < 2; });
    $('[data-sf-pick]').hidden = cs.length > 0;
    $('[data-sf-cat-title]').textContent = cs.length === 1 ? catName[cs[0]] : 'Category';
    if (kind === 'add') $$('[data-sf-other]').forEach(function (c) { c.hidden = c.dataset.sfOther === f.main_category.value; });
    $('[data-sf-last-title]').textContent = kind === 'add' ? 'Review timing' : 'Send';
    var n = 0; $$('.sf-sec').forEach(function (s) { if (!s.hidden) { n++; var x = $('[data-sf-n]', s); if (x) x.textContent = n; } });
    var agency = f.agency.checked;
    show($('[data-sf-agency]'), agency);
    $('[data-sf-email-hint]').textContent = agency ? 'Your agency address. We send a confirmation link to you and to the provider contact.'
      : kind === 'claim' && current && current.domain ? 'Must be on ' + current.domain + '. We send a confirmation link.'
      : "Must be on the provider's domain. We send a confirmation link.";
  }

  $$('.sf-tab').forEach(function (t) { t.addEventListener('click', function () { kind = t.dataset.sfKind; refresh(); }); });
  f.addEventListener('change', function (e) {
    var n = e.target.name;
    if (n === 'main_category' || n === 'other_categories' || n === 'agency') refresh();
    if (n === 'sandbox') { var l = f.sandbox_link; l.hidden = e.target.value !== 'self'; }
  });
  f.provider.addEventListener('input', function () {
    current = byName(f.provider.value);
    var note = $('[data-sf-profile-note]');
    note.textContent = '';
    if (current) {
      note.append('We list ' + current.name + ' in ' + (catName[current.cat] || 'our rankings') + (current.checked ? '. Facts last checked ' + current.checked + '. ' : '. '));
      var a = document.createElement('a'); a.href = '/providers/' + current.slug + '/'; a.textContent = 'Open the review'; note.append(a);
    }
    refresh();
  });

  // Certificate rows
  var tpl = document.getElementById('sf-cert'), box = $('[data-sf-certs]'), rows = 0;
  function addCert() {
    var node = tpl.content.firstElementChild.cloneNode(true), id = 'c' + (rows++);
    $$('input[type=radio]', node).forEach(function (r) { r.name = 'cert_' + id; });
    node.addEventListener('change', function (e) {
      if (e.target.type !== 'radio') return;
      $('[data-sf-f=link]', node).hidden = e.target.value !== 'public';
      $('[data-sf-nda]', node).hidden = e.target.value !== 'nda';
    });
    $('[data-sf-rm]', node).addEventListener('click', function () { node.remove(); });
    box.appendChild(node);
    return node;
  }
  addCert();
  $('[data-sf-add-cert]').addEventListener('click', function () { var n = addCert(); $('select', n).focus(); });

  // Turnstile loads on the first interaction with the form, not on page view.
  function turnstile() {
    if (widget !== null) return;
    widget = 0;
    var tsBox = $('[data-sf-ts]');
    var render = function () { widget = window.turnstile.render(tsBox, { sitekey: f.dataset.sfSitekey, size: 'flexible', theme: 'light', language: 'en', callback: function (t) { token = t; }, 'expired-callback': function () { token = ''; } }); };
    if (window.turnstile) return render();
    window.bvSfReady = render;
    var s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=bvSfReady';
    s.async = true; document.head.appendChild(s);
  }
  f.addEventListener('focusin', turnstile, { once: true });

  function val(n) { var el = f.elements[n]; return el && !el.disabled ? String(el.value || '').trim() : ''; }
  function checked(n) { var el = f.elements[n]; return !!(el && !el.disabled && el.checked); }
  function radio(n) { var r = $$('input[name="' + n + '"]').filter(function (x) { return x.checked && !x.disabled; })[0]; return r ? r.value : ''; }

  function collect() {
    var answers = {};
    $$('fieldset[data-sf-cat]').forEach(function (c) {
      if (c.hidden) return;
      var a = {};
      $$('input', c).forEach(function (i) {
        var m = /^[^_]+(?:-[^_]+)*__(.+)__(status|value|source)$/.exec(i.name); if (!m) return;
        var v = i.type === 'radio' ? (i.checked ? i.value : '') : i.value.trim(); if (!v) return;
        (a[m[1]] = a[m[1]] || {})[m[2]] = v;
      });
      answers[c.dataset.sfCat] = a;
    });
    var certs = $$('.sf-cert', box).map(function (r) {
      var acc = ($$('input[type=radio]', r).filter(function (x) { return x.checked; })[0] || {}).value || '';
      return { type: $('[data-sf-f=type]', r).value, issuer: $('[data-sf-f=issuer]', r).value.trim(), until: $('[data-sf-f=until]', r).value.trim(), access: acc, link: acc === 'public' ? $('[data-sf-f=link]', r).value.trim() : '' };
    }).filter(function (c) { return c.issuer || c.until || c.link || c.access === 'nda'; });
    return {
      kind: kind, provider: current ? current.slug : '', corrections: val('corrections'),
      company: kind === 'claim' && current ? current.name : val('company'), site: val('site'), logo: val('logo'),
      first_name: val('first_name'), last_name: val('last_name'), email: val('email'), role: val('role'), title: val('title'),
      agency: checked('agency') ? { name: val('agency_name'), contact: val('agency_contact') } : null,
      product: kind === 'add' ? { main_category: val('main_category'), other_categories: $$('input[name=other_categories]').filter(function (c) { return c.checked; }).map(function (c) { return c.value; }),
        deployment: val('deployment'), countries: val('countries'), sdks: val('sdks'), founded: val('founded'), hq: val('hq'), legal: val('legal'),
        hosting: val('hosting'), subprocessors: val('subprocessors'), status_page: val('status_page') } : null,
      categories: cats(), answers: answers, certificates: certs,
      pricing: { page: val('pricing_page'), full_check: val('price_full'), minimum: val('price_minimum'), contract: val('contract'), aml: val('price_aml'), free_start: checked('free_start'), publish: checked('prices_public') },
      api_docs: val('api_docs'), sandbox: { mode: radio('sandbox'), link: f.sandbox_link.hidden ? '' : val('sandbox_link'), screenshots: checked('screenshots') },
      timing: kind === 'add' ? radio('timing') : 'standard', want_placements: checked('want_placements'), want_link: checked('want_link'),
      message: val('message'), consent: checked('consent'), website: f.website.value, turnstile: token, page: location.pathname
    };
  }

  function problem(d) {
    if (kind === 'claim' && !current) return 'Pick your company from the list of reviewed providers, or use "Add a new provider".';
    var bad = $$('[required]').filter(function (i) { return !i.disabled && !(i.type === 'checkbox' ? i.checked : String(i.value).trim()); })[0];
    if (bad) { bad.focus(); return bad.type === 'checkbox' ? 'Please accept the privacy notice.' : 'Please fill in every field that is not marked optional.'; }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email)) return 'Check the work email.';
    if (d.agency) {
      if (!d.agency.name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.agency.contact)) return 'Name the agency and the provider contact who confirms.';
      if (kind === 'claim' && !onDomain(d.agency.contact, current.domain)) return 'The provider contact must use an address on ' + current.domain + '.';
    } else if (kind === 'claim' && !onDomain(d.email, current.domain)) return 'Use an address on ' + current.domain + ', or tick the agency box.';
    if (!token) return 'Please complete the check above the button.';
    return '';
  }

  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = collect(), p = problem(d), send = $('[data-sf-send]');
    err.textContent = p;
    if (p) return;
    send.disabled = true; send.textContent = 'Sending…';
    fetch(f.dataset.sfEndpoint, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(d) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) throw new Error(j.error || 'Something went wrong. Email support@beverified.org.'); return j; }); })
      .then(function () {
        f.hidden = true;
        var done = document.querySelector('[data-sf-done]');
        done.querySelector('[data-sf-done-email]').textContent = d.email;
        done.querySelector('[data-sf-done-agency]').hidden = !d.agency;
        done.hidden = false; done.focus();
        window.scrollTo(0, 0);
      })
      .catch(function (x) {
        err.textContent = x.message;
        send.disabled = false; send.textContent = 'Send request';
        if (window.turnstile && widget) { window.turnstile.reset(widget); token = ''; }
      });
  });

  // ?provider=<slug> from the "Claim this profile" link on a review
  var pre = (location.search.match(/[?&]provider=([a-z0-9-]+)/) || [])[1];
  var hit = pre && providers.filter(function (p) { return p.slug === pre; })[0];
  if (hit) { f.provider.value = hit.name; f.provider.dispatchEvent(new Event('input')); }

  refresh();
})();
