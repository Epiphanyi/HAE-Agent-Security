'use strict';
(() => {
  const data = window.HAE_DATA || [];
  const meta = window.HAE_META || {};
  const $ = id => document.getElementById(id);
  const esc = text => String(text ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const safeUrl = url => {try {const u=new URL(url);return /^https?:$/.test(u.protocol) ? esc(u.href) : '#';} catch {return '#';}};
  const published = p => ['published','accepted'].includes(p.status);
  const recent = p => p.origin==='update' && p.date_basis==='first_public' && p.date>='2026-02-01';
  const size = 18;
  let page=1, compact=false, filtered=[];
  const counts={};
  ['L1','L2','L3'].forEach(t=>{counts[t]=data.filter(p=>p.tiers.includes(t)).length; $('count-'+t).textContent=counts[t];});
  $('stat-total').textContent=data.length;
  $('stat-new').textContent=data.filter(p=>p.origin==='update').length;
  $('stat-recent').textContent=data.filter(recent).length;
  $('stat-published').textContent=data.filter(published).length;
  [...new Set(data.map(p=>p.first_public_year))].sort((a,b)=>b-a).forEach(y=>$('year').add(new Option(y,y)));
  [...new Set(data.map(p=>p.category))].sort().forEach(t=>$('topic').add(new Option(t,t)));
  function venue(p){return p.venue || (p.status==='reference' ? 'Reference / specification' : 'arXiv preprint');}
  function authorLabel(p){return p.authors.length>3 ? p.authors.slice(0,3).join(', ')+' et al.' : p.authors.join(', ');}
  function cite(p){return p.bibtex || `@misc{${p.id},\n  title = {${p.title}},\n  author = {${p.authors.join(' and ')}},\n  year = {${p.year}},\n  url = {${p.source_url}}\n}`;}
  function card(p){
    const source=safeUrl(p.source_url), tierTags=p.tiers.map(t=>`<span class="tag ${esc(t)}">${esc(t)}</span>`).join('');
    const evidence=(p.evidence || []).slice(0,5).map((e,i)=>`<a href="${safeUrl(e.url || e)}" target="_blank" rel="noopener noreferrer">${esc(e.type || 'Source '+(i+1))} ↗</a>`).join('');
    return `<article class="paper"><div class="paper-meta"><span class="paper-status ${esc(p.status)}">${esc(venue(p))}</span><span>${esc(p.year)}${p.origin==='update' ? ' <span class="new-label">NEW</span>' : ''}</span></div><h3><a href="${source}" target="_blank" rel="noopener noreferrer">${esc(p.title)}</a></h3><p class="paper-authors" title="${esc(p.authors.join(', '))}">${esc(authorLabel(p))}</p><p class="paper-summary">${esc(p.summary)}</p><div class="tags">${tierTags}<span class="tag">${esc(p.category)}</span>${p.ccf_rank ? `<span class="tag">CCF ${esc(p.ccf_rank)} · ${esc(p.ccf_edition || '2026')}</span>` : ''}${p.kind ? `<span class="tag">${esc(p.kind)}</span>` : ''}</div><details><summary>Scope &amp; source record</summary><p>${esc(p.scope || p.why || 'Included as supporting context for the survey.')}</p>${p.abstract ? `<p>${esc(p.abstract)}</p>` : ''}<p>${p.date ? (p.date_basis==='first_public'?'First public: ':'First verified publication: ')+esc(p.date)+'. ' : 'First-publication day not established. '}Checked ${esc(p.checked || meta.checked || '2026-12-11')}. ${p.origin==='update' ? 'Library expansion.' : 'Manuscript reference.'}</p>${p.reported_venue ? `<p>Author-reported venue: ${esc(p.reported_venue)}. Formal venue not independently confirmed; retained as a preprint.</p>` : ''}<div class="evidence-links">${evidence}</div></details><div class="paper-footer"><a href="${source}" target="_blank" rel="noopener noreferrer">Paper ↗</a>${p.arxiv_id && !source.includes('arxiv.org') ? `<a href="https://arxiv.org/abs/${esc(p.arxiv_id)}" target="_blank" rel="noopener noreferrer">arXiv ↗</a>` : ''}${p.code_url ? `<a href="${safeUrl(p.code_url)}" target="_blank" rel="noopener noreferrer">Code ↗</a>` : ''}<button type="button" data-cite="${esc(p.id)}">Copy BibTeX</button></div></article>`;
  }
  function syncUrl(){const q=new URLSearchParams();['query','year','status','topic','sort'].forEach(id=>{const v=$(id).value;if(v && v!=='all' && !(id==='sort'&&v==='newest'))q.set(id,v);});const ts=[...document.querySelectorAll('input[name=tier]:checked')].map(el=>el.value);if(ts.length)q.set('tiers',ts.join(','));['new-only','recent-only','code-only'].forEach(id=>{if($(id).checked)q.set(id,'1');});try{history.replaceState(null,'',location.pathname+(q.size?'?'+q:'')+location.hash);}catch{}}
  function apply(resetPage=true){
    if(resetPage)page=1;
    const query=$('query').value.trim().toLocaleLowerCase(),tiers=[...document.querySelectorAll('input[name=tier]:checked')].map(el=>el.value),terms=query.split(/\s+/).filter(Boolean);
    filtered=data.filter(p=>{
      const text=[p.title,...p.authors,p.venue,p.summary,p.category,p.subtopic,p.arxiv_id,...p.tiers].join(' ').toLocaleLowerCase();
      return terms.every(t=>text.includes(t)) && (!tiers.length||tiers.some(t=>p.tiers.includes(t))) && ($('year').value==='all'||String(p.first_public_year)===$('year').value) && ($('topic').value==='all'||p.category===$('topic').value) && ($('status').value==='all'||($('status').value==='published'?published(p):p.status===$('status').value)) && (!$('new-only').checked||p.origin==='update') && (!$('recent-only').checked||recent(p)) && (!$('code-only').checked||p.code_url);
    });
    const date=p=>p.date || String(p.year)+'-01-01';
    filtered.sort((a,b)=>$('sort').value==='title'?a.title.localeCompare(b.title):($('sort').value==='published'?(Number(published(b))-Number(published(a))):0) || date(b).localeCompare(date(a)) || a.title.localeCompare(b.title));
    render();syncUrl();
  }
  function render(){
    const pages=Math.max(1,Math.ceil(filtered.length/size));page=Math.min(page,pages);
    $('papers').innerHTML=filtered.slice((page-1)*size,page*size).map(card).join('');
    $('papers').classList.toggle('compact',compact);
    $('results-count').textContent=filtered.length+' of '+data.length+' records';
    $('empty').hidden=filtered.length!==0;
    $('page-info').textContent=filtered.length ? 'Page '+page+' of '+pages : '0 records';
    $('prev').disabled=page===1;$('next').disabled=page===pages;
    const labels=[];
    document.querySelectorAll('input[name=tier]:checked').forEach(el=>labels.push([el.value,el]));
    ['new-only','recent-only','code-only'].forEach(id=>{if($(id).checked)labels.push([$(id).parentElement.textContent.trim(),$(id)]);});
    $('active-filters').replaceChildren(...labels.map(([text,el])=>{const b=document.createElement('button');b.type='button';b.textContent=text+' ×';b.onclick=()=>{el.checked=false;apply();};return b;}));
  }
  function reset(){['year','status','topic'].forEach(id=>$(id).value='all');$('query').value='';$('sort').value='newest';document.querySelectorAll('.filters input').forEach(el=>el.checked=false);apply();}
  function showToast(message){$('toast').textContent=message;$('toast').classList.add('visible');setTimeout(()=>$('toast').classList.remove('visible'),2200);}
  async function copy(text){try{await navigator.clipboard.writeText(text);showToast('BibTeX copied');}catch{const a=document.createElement('textarea');a.value=text;a.style.position='fixed';a.style.left='-9999px';document.body.append(a);a.select();const ok=document.execCommand('copy');a.remove();showToast(ok?'BibTeX copied':'Clipboard unavailable. Download the BibTeX file instead.');}}
  document.addEventListener('click',e=>{const button=e.target.closest('[data-cite]');if(button){const p=data.find(x=>x.id===button.dataset.cite);if(p)copy(cite(p));}});
  $('query').addEventListener('input',()=>apply());
  ['year','status','topic','sort','new-only','recent-only','code-only'].forEach(id=>$(id).addEventListener('change',()=>apply()));
  document.querySelectorAll('input[name=tier]').forEach(el=>el.addEventListener('change',()=>apply()));
  $('search-form').addEventListener('submit',e=>{e.preventDefault();apply();});
  $('reset').onclick=reset;$('empty-reset').onclick=reset;
  $('view-toggle').onclick=()=>{compact=!compact;$('view-toggle').setAttribute('aria-pressed',String(compact));$('view-toggle').setAttribute('aria-label',compact?'Use card view':'Use compact list view');render();};
  $('prev').onclick=()=>{page--;render();$('library').scrollIntoView();};$('next').onclick=()=>{page++;render();$('library').scrollIntoView();};
  document.querySelectorAll('[data-preset]').forEach(el=>el.onclick=()=>{reset();document.querySelector(`input[name=tier][value="${el.dataset.preset}"]`).checked=true;apply();$('library').scrollIntoView();});
  document.addEventListener('keydown',e=>{if(e.key==='/' && !['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)){e.preventDefault();$('query').focus();}});
  const params=new URLSearchParams(location.search);
  ['query','year','status','topic','sort'].forEach(id=>{if(params.has(id))$(id).value=params.get(id);});
  ['new-only','recent-only','code-only'].forEach(id=>$(id).checked=params.get(id)==='1');
  const initialTiers=(params.get('tiers')||'').split(',');document.querySelectorAll('input[name=tier]').forEach(el=>el.checked=initialTiers.includes(el.value));
  const chosen=(meta.spotlight_ids||[]).map(id=>data.find(p=>p.id===id)).filter(Boolean).slice(0,3);
  $('spotlights').innerHTML=chosen.map((p,i)=>`<article class="spotlight"><div class="eyebrow">0${i+1} / ${esc(p.tiers.join(' + '))} · ${esc(p.category)}</div><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p><a href="${safeUrl(p.source_url)}" target="_blank" rel="noopener noreferrer">${esc(venue(p))} <span aria-hidden="true">↗</span></a></article>`).join('');
  apply();
  window.HAE_LIBRARY={get count(){return filtered.length;},get page(){return page;},get total(){return data.length;},reset};
})();
