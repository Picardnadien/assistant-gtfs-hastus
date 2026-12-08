/* Additive navigation adapter: conversion and report engines remain unchanged. */
function studioProject(value={}) {
  const fields=['name','network','booking','effectiveFrom','effectiveTo'];
  return Object.fromEntries(fields.map(key=>[key,typeof value?.[key]==='string'?value[key].slice(0,200):'']));
}
function studioAgencyName(parsed){return [...new Set((parsed?.agency?.rows||[]).map(row=>String(row.agency_name||'').trim()).filter(Boolean))].join(' + ');}
if(typeof module!=='undefined')module.exports={studioProject,studioAgencyName};
if(typeof document!=='undefined')initStudioShell();
function initStudioShell(){
  const get=id=>document.getElementById(id),text=(fr,en)=>get('app-language').value==='en'?en:fr;
  const routes=[['dashboard','Tableau de bord','Dashboard'],['sources','Sources de données','Data Sources'],['places','Places et stops','Places & Stops'],['deadheads','Deadheads','Deadheads'],['trips','Voyages et horaires','Trips & Timetables'],['validation','Centre de validation','Validation Center'],['export','Export HASTUS','HASTUS Export']];
  let current='dashboard',positions={},restoring=false;
  const nav=document.createElement('aside');nav.id='studio-sidebar';nav.dataset.noTranslate='';
  document.querySelector('main').prepend(get('workspace-section'));document.body.prepend(nav);document.body.classList.add('studio-enabled');
  function metadata(){return studioProject(state.studioProject);}
  function render(){
    const agency=studioAgencyName(state.parsed);
    nav.innerHTML=`<small>THE GTFS MISSING LINK</small><h2>Transit Data<br>Preparation Studio</h2><p class="studio-agency-name" style="overflow-wrap:anywhere" aria-live="polite">${escapeHtml(agency||text('Aucune agence chargée','No agency loaded'))}</p><nav aria-label="${text('Parcours projet','Project workflow')}">${routes.map(([id,fr,en])=>`<button type="button" data-studio-route="${id}" aria-current="${current===id?'page':'false'}">${text(fr,en)}</button>`).join('')}</nav><p>${text('Navigation · première version','Navigation · first iteration')}</p><button type="button" data-studio-tools>${text('Tous les outils existants','All existing tools')}</button>`;
  }
  function go(route){
    if(!routes.some(r=>r[0]===route))return;
    positions[current]=window.scrollY;current=route;
    const analysis=['geographic','diagnostic'].includes(state.workflow)?state.workflow:(typeof analysisJourney==='string'?analysisJourney:'geographic');
    let id='workspace-section',mode=null;
    if(route==='sources')id='feed-section';
    if(route==='places'){mode=analysis;id='mode-section';}
    if(route==='deadheads'){id='trapeze-options';get(id).open=true;}
    if(route==='trips'){mode='network';id='network-module';}
    if(route==='validation'){mode=analysis;id=state.geographicReady?'results-section':'mapping-section';}
    if(route==='export'){mode='reports';id='reports-workflow';}
    if(mode&&state.workflow!==mode)setMode(mode);
    let target=get(id);if(!target||target.classList.contains('hidden')||target.hidden)target=get('feed-section');
    nav.querySelectorAll('[data-studio-route]').forEach(n=>n.setAttribute('aria-current',n.dataset.studioRoute===route?'page':'false'));
    requestAnimationFrame(()=>{if(positions[route]!=null)window.scrollTo(0,positions[route]);else target.scrollIntoView({block:'start'});});
    state.studioNavigation={route,positions:{...positions}};
  }
  document.addEventListener('click',e=>{if(e.target.closest('[data-studio-workspace]'))get('workspace-section').scrollIntoView({block:'start'});const b=e.target.closest('[data-studio-route]');if(b)go(b.dataset.studioRoute);if(e.target.closest('[data-studio-tools]'))get('mode-section').scrollIntoView();});
  get('app-language').addEventListener('change',render);
  window.refreshStudioAgency=()=>{const label=nav.querySelector('.studio-agency-name');if(label)label.textContent=studioAgencyName(state.parsed)||text('Aucune agence chargée','No agency loaded');};
  // Restore only UI metadata; never replay conversion actions or saved inputs.
  window.refreshStudioProject=()=>{if(restoring)return;restoring=true;positions=state.studioNavigation?.positions||{};current=routes.some(r=>r[0]===state.studioNavigation?.route)?state.studioNavigation.route:'dashboard';render();restoring=false;};
  window.addEventListener('scroll',()=>{positions[current]=window.scrollY;state.studioNavigation={route:current,positions:{...positions}};},{passive:true});
  render();
}
