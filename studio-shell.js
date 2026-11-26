/* Additive navigation adapter: conversion and report engines remain unchanged. */
function studioProject(value={}) {
  const fields=['name','network','booking','effectiveFrom','effectiveTo'];
  return Object.fromEntries(fields.map(key=>[key,typeof value?.[key]==='string'?value[key].slice(0,200):'']));
}
if(typeof module!=='undefined')module.exports={studioProject};
if(typeof document!=='undefined')initStudioShell();
function initStudioShell(){
  const get=id=>document.getElementById(id),text=(fr,en)=>get('app-language').value==='en'?en:fr;
  const routes=[['dashboard','Tableau de bord','Dashboard'],['sources','Sources de données','Data Sources'],['places','Places et stops','Places & Stops'],['deadheads','Deadheads','Deadheads'],['trips','Voyages et horaires','Trips & Timetables'],['validation','Centre de validation','Validation Center'],['export','Export HASTUS','HASTUS Export'],['settings','Paramètres du projet','Project Settings']];
  let current='dashboard',positions={},restoring=false;
  const nav=document.createElement('aside');nav.id='studio-sidebar';nav.dataset.noTranslate='';
  const dashboard=document.createElement('section');dashboard.id='studio-dashboard';dashboard.className='panel';dashboard.dataset.noTranslate='';
  document.querySelector('main').prepend(dashboard);document.body.prepend(nav);document.body.classList.add('studio-enabled');
  function metadata(){return studioProject(state.studioProject);}
  function render(){
    const p=metadata();
    nav.innerHTML=`<small>THE GTFS MISSING LINK</small><h2>Transit Data<br>Preparation Studio</h2><p class="studio-project-name">${escapeHtml(p.name||text('Projet sans titre','Untitled project'))}</p><nav aria-label="${text('Parcours projet','Project workflow')}">${routes.map(([id,fr,en])=>`<button type="button" data-studio-route="${id}" aria-current="${current===id?'page':'false'}">${text(fr,en)}</button>`).join('')}</nav><p>${text('Navigation · première version','Navigation · first iteration')}</p><button type="button" data-studio-tools>${text('Tous les outils existants','All existing tools')}</button>`;
    dashboard.innerHTML=`<p class="eyebrow">TRANSIT DATA PREPARATION STUDIO</p><h2>${text('Votre projet de préparation','Your preparation project')}</h2><p>${text('Importez vos sources, vérifiez les affectations puis préparez les imports HASTUS. Les outils de conversion existants restent disponibles.','Import sources, review assignments and prepare HASTUS imports. Existing conversion tools remain available.')}</p><div class="studio-actions"><button type="button" data-studio-workspace>${text('Choisir ou rouvrir un espace de travail','Choose or reopen a workspace')}</button><button type="button" data-studio-route="places">${text('Préparer les places','Prepare places')}</button><button type="button" data-studio-route="export">${text('Rapports et exports','Reports and exports')}</button></div><div id="studio-summary" aria-live="polite"></div><details id="studio-project-settings"><summary>${text('Identité du projet','Project identity')}</summary><form id="studio-project-form"><div class="studio-fields">${[['name','Nom du projet','Project name'],['network','Réseau','Network'],['booking','Booking','Booking'],['effectiveFrom','Date de début','Effective from'],['effectiveTo','Date de fin','Effective to']].map(([key,fr,en])=>`<label>${text(fr,en)}<input name="${key}" type="${key.startsWith('effective')?'date':'text'}" maxlength="200" value="${escapeHtml(p[key])}"></label>`).join('')}</div><p>${text('Identité incluse dans la sauvegarde de l’espace de travail. Pour un projet sans sources, téléchargez un brouillon.','Identity is included in the workspace save. For a project without sources, download a draft.')}</p><div class="studio-actions"><button type="button" id="studio-draft-save">${text('Télécharger la fiche projet','Download project details')}</button><label>${text('Rouvrir une fiche projet','Reopen project details')}<input id="studio-draft-open" type="file" accept=".json"></label></div><output id="studio-project-status" role="status"></output></form></details><p class="studio-scope">${text('Étape actuelle : navigation et espace projet. La comparaison des versions deadhead, le registre unifié des anomalies et les nouvelles conversions seront intégrés après validation de cette ergonomie.','Current stage: navigation and project workspace. Deadhead version comparison, unified issues and new conversions follow the review of this interface.')}</p>`;
    get('studio-project-form').addEventListener('submit',e=>e.preventDefault());
    get('studio-project-form').addEventListener('change',e=>{if(!e.target.name)return;state.studioProject=studioProject(Object.fromEntries(new FormData(get('studio-project-form'))));queueQuickSave();nav.querySelector('.studio-project-name').textContent=metadata().name||text('Projet sans titre','Untitled project');get('studio-project-status').textContent=text('Identité modifiée ; sauvegardez votre espace ou téléchargez la fiche.','Identity changed; save your workspace or download the details.');});
    get('studio-draft-save').onclick=()=>download('transit-project.json',JSON.stringify({format:'transit-project-identity',version:1,project:metadata()},null,2),'application/json');
    get('studio-draft-open').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{if(f.size>100000)throw Error(text('Fichier trop volumineux.','File too large.'));const data=JSON.parse(await f.text());if(data.format!=='transit-project-identity'||data.version!==1)throw Error(text('Fiche projet non reconnue.','Unrecognized project details.'));state.studioProject=studioProject(data.project);queueQuickSave();render();get('studio-project-settings').open=true;}catch(error){get('studio-project-status').textContent=error.message;}};
    updateSummary();
  }
  function updateSummary(){
    const stops=state.parsed.stops?.rows?.length||0,tp=state.timingPointIds?.size||0,places=state.places?.length||0;
    get('studio-summary').textContent=`${stops} stops · ${tp} ${text('TP identifiés par l’analyse','TPs identified by analysis')} · ${places} places — ${text('Les TP et les affectations sont des mesures distinctes.','Timing points and assignments are distinct measures.')}`;
  }
  function go(route){
    if(!routes.some(r=>r[0]===route))return;
    positions[current]=window.scrollY;current=route;
    const analysis=['geographic','diagnostic'].includes(state.workflow)?state.workflow:(typeof analysisJourney==='string'?analysisJourney:'geographic');
    let id='studio-dashboard',mode=null;
    if(route==='sources')id='feed-section';
    if(route==='places'){mode=analysis;id='mode-section';}
    if(route==='deadheads'){id='trapeze-options';get(id).open=true;}
    if(route==='trips'){mode='network';id='network-module';}
    if(route==='validation'){mode=analysis;id=state.geographicReady?'results-section':'mapping-section';}
    if(route==='export'){mode='reports';id='reports-workflow';}
    if(mode&&state.workflow!==mode)setMode(mode);
    if(route==='settings')get('studio-project-settings').open=true;
    let target=get(id);if(!target||target.classList.contains('hidden')||target.hidden)target=get('feed-section');
    nav.querySelectorAll('[data-studio-route]').forEach(n=>n.setAttribute('aria-current',n.dataset.studioRoute===route?'page':'false'));
    updateSummary();requestAnimationFrame(()=>{if(positions[route]!=null)window.scrollTo(0,positions[route]);else target.scrollIntoView({block:'start'});});
    state.studioNavigation={route,positions:{...positions}};
  }
  document.addEventListener('click',e=>{if(e.target.closest('[data-studio-workspace]'))get('workspace-section').scrollIntoView({block:'start'});const b=e.target.closest('[data-studio-route]');if(b)go(b.dataset.studioRoute);if(e.target.closest('[data-studio-tools]'))get('mode-section').scrollIntoView();});
  get('app-language').addEventListener('change',render);
  // Restore only UI metadata; never replay conversion actions or saved inputs.
  window.refreshStudioProject=()=>{if(restoring)return;restoring=true;positions=state.studioNavigation?.positions||{};current=routes.some(r=>r[0]===state.studioNavigation?.route)?state.studioNavigation.route:'dashboard';render();restoring=false;};
  window.addEventListener('scroll',()=>{positions[current]=window.scrollY;state.studioNavigation={route:current,positions:{...positions}};},{passive:true});
  render();
}
