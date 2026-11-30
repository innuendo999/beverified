# Liveness 1.1 dry run (docs/scoring-liveness.md, revision of 2026-12-01). Same research inputs as 1.0
# (scripts/liveness/dry-run-1.0.py, reports/liveness-1.0-dry-run.md) plus DHS RIVR Track 3 PAD aliases and
# FIDO Face Verification certificates. Not wired to the build. Prints the 1.1 table and the 1.0 rank for comparison.
import yaml, glob, datetime, re, importlib.util, io, contextlib
TODAY = datetime.date(2026, 12, 1)
spec = importlib.util.spec_from_file_location("v10", "scripts/liveness/dry-run-1.0.py")
v10 = importlib.util.module_from_spec(spec)
with contextlib.redirect_stdout(io.StringIO()): spec.loader.exec_module(v10)
W = dict(pad=25, iad=25, users=20, assur=10, data=10, integ=5, price=5)
PAD, IAD, WCAG, RETENTION, CONSENT, ONE_N, OWN_PRICE = v10.PAD, dict(v10.IAD), v10.WCAG, v10.RETENTION, v10.CONSENT, v10.ONE_N, v10.OWN_PRICE
# Advance.AI: BixeLab CEN/TS 18099 evaluation announced (vendor blog, Biometric Update Sep 2026); letter not opened, so 'announced' (3), not 4.
IAD['advance-ai'] = 3
# DHS RIVR 2025 Track 3 (mdtf.org/rivr/Results), only aliases the vendor disclosed:
# Paravision P9: only passive system to meet all PAD thresholds (APCER <1.7%, BPCER <0.5%).
# Incode P1: BPCER threshold met (vendor blog); A4: APCER <1.7%, met 3 of 4 thresholds; BPCER 6.4% is above the 5% active threshold.
RIVR_APCER = {'paravision', 'incode'}          # APCER threshold met in its group
RIVR_BPCER = {'paravision', 'incode'}          # BPCER threshold met in its group, BPCER published
def months(d): return (TODAY - d).days / 30.44
def fido(d):
    for c in d.get('certifications') or []:
        if c.get('program') == 'fido_face' and c['status'] == 'confirmed': return c.get('level') or 1
    return 0
def pad(s, d):
    best = 1.5
    if s in PAD:
        lvl, dt, _ = PAD[s]; base = {3: 5, 2: 4.5, 1: 3.5}.get(lvl, 1.5)
        if dt:
            m = months(datetime.date.fromisoformat(dt))
            base -= 1 if m > 36 else 0.5 if m > 24 else 0
        best = max(best, base)
    f = fido(d)
    if f: best = max(best, {3: 5, 2: 4.5, 1: 3.5}[f])   # unexpired FIDO certificate = current letter at its level
    if s in RIVR_APCER: best += 0.5
    return max(1.5, min(5, best))
def score(d):
    s = d['slug']; c = d.get('capabilities') or {}; i = d.get('integration') or {}
    st = lambda k: (c.get(k) or {}).get('status'); it = lambda k: (i.get(k) or {}).get('status')
    certs = d.get('certifications') or []
    bp_pub = (s in PAD and PAD[s][2]) or s in RIVR_BPCER
    users = 2 + (1 if bp_pub else 0) + (0.5 if s in RIVR_BPCER else 0) + (1 if fido(d) else 0) \
        + (0.5 if it('sdk_web') == 'yes' else 0) + (0.5 if st('manual_review') in ('yes', 'add_on') else 0) + (0.5 if s in WCAG else 0)
    fw = {lab for x in certs if x['status'] == 'confirmed' for lab, rx in
          [('DIATF', r'DIATF|DVSTF|Digital Verification Serv|UK DVS'), ('ETSI', r'119 ?461'), ('Kantara', r'Kantara|IAL ?2|800-63')] if re.search(rx, x['name'])}
    assur = 1.5 + (2 if fw else 0) + (1 if len(fw) > 1 else 0)
    sec = [x for x in certs if re.search(r'27001|SOC 2', x['name']) and not re.search(r'27001:2013', x['name'])]
    dep = st('deployment')
    data = 1.5 + (1.5 if s in RETENTION else 0) + (1 if st('data_residency') in ('yes', 'partial') or dep in ('on_prem', 'cloud_and_on_prem') else 0) \
        + (0.5 if s in CONSENT else 0) + (1 if any(x['status'] == 'confirmed' for x in sec) else 0.5 if sec else 0)
    inc = [x for x in v10_incidents if x['slug'] == s and x.get('counted') is not False and months(datetime.date.fromisoformat(str(x['date']))) <= 24]
    data -= len(inc)
    sdks = sum(it(k) == 'yes' for k in ('sdk_web', 'sdk_ios', 'sdk_android'))
    integ = 1 + (1 if it('docs_public') == 'yes' else 0) + (1 if sdks == 3 else 0.5 if sdks == 2 else 0) \
        + (1 if it('sandbox') == 'yes' else 0.5 if it('sandbox') == 'partial' else 0) + (0.5 if st('reverification') == 'yes' else 0) + (0.5 if s in ONE_N else 0)
    m = ((d.get('pricing') or {}).get('model') or {}).get('published')
    price = OWN_PRICE.get(s, {'core': 4, 'partial': 3}.get(m, 2))
    sub = dict(pad=pad(s, d), iad=IAD.get(s, 1.5), users=min(5, users), assur=min(5, assur), data=max(1, min(5, data)), integ=min(5, integ), price=price)
    return sum(sub[k] * W[k] for k in W) / sum(W.values()), sub, inc
v10_incidents = yaml.safe_load(open('src/_data/incidents.yml')).get('items', [])
rank = yaml.safe_load(open('src/_data/rankings.yml'))['liveness-detection']['providers']
cur = {e['slug']: n + 1 for n, e in enumerate(rank)}
rows = []
for f in sorted(glob.glob('src/_data/providers/*.yml')):
    d = yaml.safe_load(open(f))
    if d.get('status') != 'published' or ((d.get('capabilities') or {}).get('liveness') or {}).get('status') != 'yes': continue
    t, sub, inc = score(d); t10, _ = v10.score(d)
    rows.append((t, d['slug'], t10, sub, inc))
r10 = {s: n for n, s in enumerate([r[1] for r in sorted(rows, key=lambda r: -r[2])], 1)}
rows.sort(key=lambda r: (-round(r[0] + 1e-9, 1), -r[0]))
print('| # | Provider | 1.1 | 1.0 | #1.0 | On page now | PAD | IAD | Users | Assurance | Data | Integr. | Price |')
print('|---|---|---|---|---|---|---|---|---|---|---|---|---|')
for n, (t, s, t10, sub, inc) in enumerate(rows, 1):
    print(f"| {n} | {s} | {round(t + 1e-9, 1)} | {round(t10 + 1e-9, 1)} | {r10[s]} | {cur.get(s, '-')} | " + ' | '.join(str(sub[k]) for k in W) + (' | incident' if inc else ' |'))
