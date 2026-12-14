"""Regenerate public catalogue views. Python standard library only."""
from pathlib import Path
import json,csv,re
ROOT=Path(__file__).resolve().parents[1]
rows=json.loads((ROOT/'data/papers.json').read_text(encoding='utf-8'))
old=json.loads((ROOT/'data/stats.json').read_text(encoding='utf-8'))
new=[r for r in rows if r['origin']=='update']
stats=dict(checked=old['checked'],total=len(rows),manuscript_references=sum(r['origin']=='manuscript' for r in rows),new_additions=len(new),new_since_feb_2026=sum(r['date_basis']=='first_public' and r['date']>='2026-02-01' for r in new),published_or_accepted=sum(r['status'] in ('published','accepted') for r in rows),new_published_or_accepted=sum(r['status'] in ('published','accepted') for r in new),new_ccf_ab=sum(bool(r['ccf_rank']) for r in new),tier_counts={t:sum(t in r['tiers'] for r in rows) for t in ('L1','L2','L3','Context')},duplicates_merged=old.get('duplicates_merged',0),publication_status_checks=len(json.loads((ROOT/'data/publication_updates.json').read_text(encoding='utf-8'))),spotlight_ids=old.get('spotlight_ids',[]))
def write(p,s):p.parent.mkdir(exist_ok=True,parents=True);p.write_text(s.strip()+'\n',encoding='utf-8',newline='\n')
def md(s):return str(s).replace('|','&#124;').replace('\n',' ')
def listing(subset):
 out=['| Study | Contribution / scope | Status |','|:--|:--|:--|']
 for p in subset:
  names=', '.join(p['authors'][:3])+(' et al.' if len(p['authors'])>3 else '')
  links=f"[Paper]({p['source_url']})"+(f" · [Code]({p['code_url']})" if p['code_url'] else '')
  tags=' · '.join(p['tiers']);pre='**NEW** · ' if p['origin']=='update' else ''
  out.append(f"| {pre}**{md(p['title'])}**<br>{md(names)}<br>{links} | {md(p['summary'])}<br><sub>{md(tags)} · {md(p['category'])}</sub> | {md(p['venue'] or ('Reference' if p['status']=='reference' else 'Preprint'))}<br><sub>{p['year']}; {p['status']}</sub> |")
 return '\n'.join(out)
nav='[Repository](../README.md) · [All records](README.md) · [New additions](2025-2026-update.md) · [Policy](../CURATION.md)\n\n'
write(ROOT/'papers/README.md',nav+f"# Research catalogue\n\n**{len(rows)} distinct records**: {stats['manuscript_references']} manuscript references + {len(new)} new studies. Curated {stats['checked']}.\n\nA work spanning tiers appears on each relevant tier page, but only once in the canonical data. Publication years and first-public / first-verified dates are distinct.\n\n[L1 Cognitive](L1.md) · [L2 Execution](L2.md) · [L3 Collective](L3.md)\n\n## Technical studies and surveys\n\n"+listing([p for p in rows if p['tiers']!=['Context']])+'\n\n## Background and protocols\n\n'+listing([p for p in rows if p['tiers']==['Context']]))
for tier,title in [('L1','Cognitive integrity'),('L2','Execution authority'),('L3','Collective resilience')]:
 subset=[p for p in rows if tier in p['tiers']]
 write(ROOT/'papers'/f'{tier}.md',nav+f'# {tier} · {title}\n\n{len(subset)} records. Inherited mechanisms are explicitly scoped in the canonical source.\n\n'+listing(subset))
write(ROOT/'papers/2025-2026-update.md',nav+f"# 2025–2026 additions\n\n**{len(new)} new technical studies**, separate from the manuscript bibliography. {stats['new_since_feb_2026']} have verified first-public dates on/after 1 February 2026. Dates known only from final venues are not counted as proven first-public dates.\n\n"+listing(new))
updates=json.loads((ROOT/'data/publication_updates.json').read_text(encoding='utf-8'))
write(ROOT/'papers/PUBLICATION_UPDATES.md',nav+'# Existing-paper publication checks\n\nVerified '+stats['checked']+'. First public dates remain separate from formal publication years. These checks update the library, not the manuscript PDF.\n\n| Work | Previously recorded | Verified record | Evidence / correction |\n|:--|:--|:--|:--|\n'+'\n'.join(f"| {md(u['title'])} | {md(u['before']['venue'])} ({u['before']['year']}) | {md(u['after']['venue'])} ({u['after']['year']}) | [Primary evidence]({u['evidence_url']}). {md(u['note'])} |" for u in updates))
spot=['| Study | Why read it? | Verified status |','|:--|:--|:--|']
for phrase in ('Skill-Inject:','Membrane:','Colosseum:','MCP Security Bench','AgentDyn:','PAC-BENCH:','The Attacker Moves Second:','FragFuse:','PROBE:'):
 p=next((r for r in new if r['title'].startswith(phrase)),None)
 if p:spot.append(f"| [{md(p['title'])}]({p['source_url']}) | {md(p['summary'])} | {md(p['venue'])} |")
readme=(ROOT/'assets/README.template.md').read_text(encoding='utf-8').replace('{{spotlights}}','\n'.join(spot))
for k,v in stats.items():readme=readme.replace('{{'+k+'}}',str(v))
assert not re.search(r'\{\{\w+\}\}',readme)
write(ROOT/'README.md',readme)
fields=['id','title','authors','year','first_public_year','publication_year','date','date_basis','date_precision','venue','status','tiers','category','subtopic','kind','summary','scope','why','source_url','arxiv_id','doi','code_url','origin','ccf_rank','ccf_edition','checked','evidence']
for folder in (ROOT/'data',ROOT/'docs/data'):
 folder.mkdir(exist_ok=True,parents=True)
 write(folder/'papers.json',json.dumps(rows,ensure_ascii=False,indent=2))
 write(folder/'stats.json',json.dumps(stats,ensure_ascii=False,indent=2))
 write(folder/'papers.bib','\n\n'.join(r['bibtex'] for r in rows))
 write(folder/'publication_updates.json',json.dumps(updates,ensure_ascii=False,indent=2))
 with (folder/'papers.csv').open('w',encoding='utf-8-sig',newline='') as f:
  w=csv.DictWriter(f,fieldnames=fields,lineterminator='\n');w.writeheader()
  for r in rows:w.writerow({k:('; '.join(r[k]) if k in ('authors','tiers') else json.dumps(r[k],ensure_ascii=False) if k=='evidence' else r.get(k,'')) for k in fields})
write(ROOT/'docs/data/papers.js','window.HAE_DATA = '+json.dumps(rows,ensure_ascii=False,separators=(',',':'))+';\nwindow.HAE_META = '+json.dumps(stats,ensure_ascii=False)+';')
print(f"Built {len(rows)} records, {len(new)} additions")
