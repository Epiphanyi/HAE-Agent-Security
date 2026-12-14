"""Validate catalogue invariants and generated links without network calls."""
from pathlib import Path
from urllib.parse import urlsplit,unquote
import json,re,csv
ROOT=Path(__file__).resolve().parents[1]
data=json.loads((ROOT/'data/papers.json').read_text(encoding='utf-8'))
stats=json.loads((ROOT/'data/stats.json').read_text(encoding='utf-8'))
assert len(data)==stats['total']
assert len({r['id'] for r in data})==len(data),'Duplicate stable IDs'
assert len({re.sub('[^a-z0-9]','',r['title'].lower()) for r in data})==len(data),'Duplicate titles'
assert sum(r['origin']=='manuscript' for r in data)==127,'Original bibliography changed'
assert sum(r['origin']=='update' for r in data)==stats['new_additions']
assert stats['new_since_feb_2026']==sum(r['origin']=='update' and r['date_basis']=='first_public' and r['date']>='2026-02-01' for r in data)
for r in data:
 assert r['title'] and r['authors'] and all(isinstance(a,str) and a for a in r['authors'])
 assert r['status'] in ('published','accepted','preprint','reference')
 assert r['tiers'] and all(t in ('L1','L2','L3','Context') for t in r['tiers'])
 assert r['date_basis'] in ('first_public','first_verified','year_only')
 assert not r['date'] or re.fullmatch(r'\d{4}(?:-\d{2})?(?:-\d{2})?',r['date'])
 assert r['date']<=r['checked']
 assert r['evidence'] and r['summary']
 assert not r.get('abstract'),'Do not republish complete source abstracts'
 if r['ccf_rank']:assert r['status'] in ('published','accepted') and not re.search('workshop|findings|asew',r['venue'],re.I)
 for url in [r['source_url'],r['code_url']]+[e['url'] for e in r['evidence']]:
  if url:assert urlsplit(url).scheme in ('http','https') and urlsplit(url).netloc,url
  if url:assert url not in ('https://arxiv.org/abs/','https://doi.org/'),('Empty identifier',r['id'])
 assert r['bibtex'].count('{')==r['bibtex'].count('}'),r['id']
for name in ('papers.json','papers.csv','papers.bib','stats.json','publication_updates.json'):
 assert (ROOT/'data'/name).read_bytes()==(ROOT/'docs/data'/name).read_bytes(),name
csv_rows=list(csv.DictReader((ROOT/'data/papers.csv').open(encoding='utf-8-sig')))
assert {r['id'] for r in csv_rows}=={r['id'] for r in data}
keys=re.findall(r'@\w+\{([^,]+),',(ROOT/'data/papers.bib').read_text(encoding='utf-8'))
assert len(keys)==len(set(keys))==len(data)
assert '{{' not in (ROOT/'README.md').read_text(encoding='utf-8')
broken=[]
for p in list(ROOT.glob('*.md'))+list((ROOT/'papers').glob('*.md'))+list((ROOT/'docs').glob('*.md')):
 for target in re.findall(r'\]\(([^)]+)\)',p.read_text(encoding='utf-8')):
  if urlsplit(target).scheme or target.startswith('#'):continue
  dest=(p.parent/unquote(target.split('#')[0])).resolve()
  if not dest.exists():broken.append((str(p.relative_to(ROOT)),target))
assert not broken,broken
for f in ('index.html','app.js','style.css','assets/mark.svg','data/papers.js'):
 assert (ROOT/'docs'/f).exists()
print(f"Validated {len(data)} distinct records, {stats['new_additions']} additions, all generated exports and local Markdown links")
