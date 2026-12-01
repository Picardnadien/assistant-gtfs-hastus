/* Pure Trapeze import engine. Serialized into HTML reports; no network or global state. */
function trapezeImportTools(){
  const str=v=>String(v??''),trim=v=>str(v).trim(),key=v=>trim(v).toUpperCase(),clone=v=>JSON.parse(JSON.stringify(v));
  const validCode=v=>trim(v).length>0&&/^[A-Za-z0-9 _-]{1,8}$/.test(str(v));
  const defaults=()=>({enabled:false,endpointDeadheadsOnly:false,coordinateOverrides:[],garages:[],garageCodes:{},aliases:{},mappings:{},relations:{},assignmentApprovals:{},version:'2701_B',versionDescription:'Trapeze import',distanceUnit:'source',periods:[{name:'AM',start:'05:00',end:'07:30'},{name:'PM',start:'16:01',end:'16:30'},{name:'EVENING',start:'16:31',end:'23:59'}],sheets:[],audit:[]});
  const ranges=p=>Array.isArray(p.ranges)?p.ranges:[{start:p.start,end:p.end}];
  function config(value){const c={...defaults(),...clone(value||{})};delete c.garageSuggestions;return c;}
  function time(value,numericExcel=false){
    if(value==null||trim(value)==='')return null;
    if(numericExcel){const n=Number(value);return Number.isFinite(n)&&n>=0?Math.round(n*1440):null;}
    const m=trim(value).match(/^(\d{1,3}):([0-5]\d)(?::([0-5]\d))?$/);return m?Number(m[1])*60+Number(m[2])+Number(m[3]||0)/60:null;
  }
  function duration(v){if(trim(v)==='')return null;const m=trim(v).match(/^(\d+)h([0-5]?\d)$/i);if(m)return +m[1]*60+(+m[2]);const t=time(v);if(t!==null)return t;const n=Number(str(v).replace(',','.'));return Number.isFinite(n)&&n>=0?n:null;}
  const fields=['from','fromDescription','to','toDescription','start','end','duration','distance'];
  const aliases={from:['fromnode','originnode','from','origin'],fromDescription:['fromnodedescription','fromnodename','origindescription'],to:['tonode','destinationnode','to','destination'],toDescription:['tonodedescription','tonodename','destinationdescription'],start:['fromtime','starttime','start'],end:['totime','endtime','end'],duration:['duration','time','traveltime','minutes'],distance:['distance','dist']};
  function detect(rows){let best={header:0,map:{},score:0};for(let i=0;i<Math.min(30,rows.length);i++){const map={};for(const f of fields){const matches=rows[i].map((v,j)=>aliases[f].includes(key(v).replace(/[^A-Z0-9]/g,'').toLowerCase())?j:-1).filter(j=>j>=0);if(matches.length===1)map[f]=matches[0];}const score=Object.keys(map).length;if(score>best.score)best={header:i,map,score};}return best;}
  function records(sheets){const out=[];for(const sheet of sheets||[]){if(!['Garage','Interline'].includes(sheet.role))continue;const m=sheet.mapping||{};for(let i=sheet.header+1;i<sheet.rows.length;i++){const row=sheet.rows[i];if(!row.some(v=>trim(v)))continue;const get=f=>row[m[f]]??'';out.push({id:sheet.name+':'+(sheet.rowNumbers?.[i]||i+1),sheet:sheet.name,role:sheet.role,row:sheet.rowNumbers?.[i]||i+1,from:str(get('from')),to:str(get('to')),fromDescription:str(get('fromDescription')),toDescription:str(get('toDescription')),start:time(get('start'),sheet.types?.[i]?.[m.start]==='n'),end:time(get('end'),sheet.types?.[i]?.[m.end]==='n'),duration:duration(get('duration')),distance:trim(get('distance'))===''?null:Number(str(get('distance')).replace(',','.')),source:clone(row)});}}return out;}
  function gtfsFacts(tables){
    const stops=clone(tables.stops?.rows||[]),times=tables.times?.rows||tables.stop_times?.rows||[],trips=tables.trips?.rows||[],stats=new Map(),tripRows=new Map(),issues=[];
    const item=id=>{if(!stats.has(id))stats.set(id,{id,occurrences:0,trips:new Set(),starts:new Set(),ends:new Set(),intermediate:0,timing:false});return stats.get(id);};
    for(const r of times){const id=str(r.stop_id),t=item(id);t.occurrences++;t.trips.add(str(r.trip_id));if(trim(r.timepoint)==='1')t.timing=true;const trip=str(r.trip_id);if(!tripRows.has(trip))tripRows.set(trip,[]);tripRows.get(trip).push(r);}
    const endpoints=[];
    for(const [id,rows]of tripRows){const sequences=rows.map(r=>trim(r.stop_sequence)===''?NaN:Number(r.stop_sequence));if(sequences.some(n=>!Number.isInteger(n)||n<0)||new Set(sequences).size!==sequences.length){issues.push({code:'INVALID_SEQUENCE',subject:id,detail:'Missing, duplicate or malformed stop_sequence; endpoints not inferred.'});continue;}const sorted=rows.map((r,i)=>({r,n:sequences[i]})).sort((a,b)=>a.n-b.n).map(x=>x.r),first=sorted[0],last=sorted[sorted.length-1];item(str(first.stop_id)).starts.add(id);item(str(last.stop_id)).ends.add(id);for(const r of sorted.slice(1,-1))item(str(r.stop_id)).intermediate++;endpoints.push({trip:id,first:str(first.stop_id),last:str(last.stop_id),start:time(first.departure_time||first.arrival_time),end:time(last.arrival_time||last.departure_time)});}
    return {stops,stats:[...stats.values()].map(v=>({...v,trips:[...v.trips],starts:[...v.starts],ends:[...v.ends]})),endpoints,trips:trips.map(t=>({trip_id:t.trip_id,block_id:t.block_id,service_id:t.service_id})),issues,hasFrequencies:Boolean(tables.frequencies?.rows?.length),timepointKnown:(tables.times?.headers||tables.stop_times?.headers||[]).includes('timepoint')};
  }
  // User-provided deadhead.oir, embedded byte-for-byte for offline HTML reports.
  function deadheadImportScript(){return Uint8Array.from(atob('I19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX18NCiMNCiMgTW9kdWxlOiBmaWxlc1xvaXJcZGVhZGhlYWQub2lyDQojDQojIENvcHlyaWdodCAoYykgMjAwMSwgR2lybyBpbmMuDQojDQojX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fX19fXw0KDQpsaW5lIGRlYWRoZWFkX3ZlcnNpb24NCiAge2tleXdvcmQgZGVhZGhlYWRfdmVyc2lvbg0KICAgb2JqZWN0IGRlYWRoZWFkX3ZlcnNpb24NCiAgIGl0ZW0gZGh2X2lkZW50aWZpZXINCiAgIGl0ZW0gZGh2X2Rlc2NyaXB0aW9uDQogICBpdGVtIGRodl9maXJzdF92YXJpYXRpb25fbmFtZQ0KICAgaXRlbSBkaHZfc2Vjb25kX3ZhcmlhdGlvbl9uYW1lDQogICBpdGVtIGRodl90aGlyZF92YXJpYXRpb25fbmFtZQ0KICAgaXRlbSBkaHZfYmFzZV92YXJpYXRpb25fc3BlZWRfcGF0dGVybg0KICAgaXRlbSBkaHZfZmlyc3RfdmFyaWF0aW9uX3NwZWVkX3BhdHRlcm4NCiAgIGl0ZW0gZGh2X3NlY29uZF92YXJpYXRpb25fc3BlZWRfcGF0dGVybg0KICAgaXRlbSBkaHZfdGhpcmRfdmFyaWF0aW9uX3NwZWVkX3BhdHRlcm4NCiAgIGl0ZW0gZGh2X293bmVyDQogICBpdGVtIGRodl9wdWJsaWNfYWNjZXNzDQogICBpdGVtIGRodl9kYXRhX2dyb3VwDQogICBsaW5lIGRlYWRoZWFkX3ZlcnNpb25faW50ZXJ2YWwNCiAgICAgIHsNCiAgICAgIGtleXdvcmQgZGVhZGhlYWRfdmVyc2lvbl9pbnRlcnZhbA0KICAgICAgb2JqZWN0IGRlYWRoZWFkX3ZlcnNpb25faW50ZXJ2YWwNCiAgICAgIGl0ZW0gZHR2aW50X3R5cGUNCiAgICAgIGl0ZW0gZHR2aW50X3ZhcmlhdGlvbg0KICAgICAgaXRlbSBkdHZpbnRfc3RhcnRfdGltZQ0KICAgICAgaXRlbSBkdHZpbnRfZW5kX3RpbWUNCiAgICAgIH0NCiAgfQ0KbGluZSBkZWFkaGVhZA0KICB7a2V5d29yZCBsaW5rZHQNCiAgIG9iamVjdCBsaW5rZHQNCiAgIGl0ZW0gbGlua2R0X2R0X3ZlcnNpb24NCiAgIGl0ZW0gbGlua2R0X3N0YXJ0X3BsYWNlDQogICBpdGVtIGxpbmtkdF9lbmRfcGxhY2UNCiAgIGl0ZW0gbGlua2R0X3ZlaGljbGVfZ3JvdXANCiAgIGl0ZW0gbGlua2R0X2Jhc2VfZHVyYXRpb24NCiAgIGl0ZW0gbGlua2R0X2Jhc2VfZGlzdGFuY2UNCiAgIGl0ZW0gbGlua2R0X2Jhc2VfY2FsY19tZXRob2QNCiAgIGl0ZW0gbGlua2R0X2Jhc2Vfc3BlZWRfcGF0dGVybg0KICAgaXRlbSBsaW5rZHRfZmlyc3RfdmFyX2R1cmF0aW9uDQogICBpdGVtIGxpbmtkdF9maXJzdF92YXJfZGlzdGFuY2UNCiAgIGl0ZW0gbGlua2R0X2ZpcnN0X3Zhcl9jYWxjX21ldGhvZA0KICAgaXRlbSBsaW5rZHRfZmlyc3RfdmFyX3NwZWVkX3BhdHRlcm4NCiAgIGl0ZW0gbGlua2R0X3NlY29uZF92YXJfZHVyYXRpb24NCiAgIGl0ZW0gbGlua2R0X3NlY29uZF92YXJfZGlzdGFuY2UNCiAgIGl0ZW0gbGlua2R0X3NlY29uZF92YXJfY2FsY19tZXRob2QNCiAgIGl0ZW0gbGlua2R0X3NlY29uZF92YXJfc3BlZWRfcGF0dGVybg0KICAgaXRlbSBsaW5rZHRfdGhpcmRfdmFyX2R1cmF0aW9uDQogICBpdGVtIGxpbmtkdF90aGlyZF92YXJfZGlzdGFuY2UNCiAgIGl0ZW0gbGlua2R0X3RoaXJkX3Zhcl9jYWxjX21ldGhvZA0KICAgaXRlbSBsaW5rZHRfdGhpcmRfdmFyX3NwZWVkX3BhdHRlcm4NCiAgIGl0ZW0gbGlua2R0X3JvdXRpbmdfaW5zdHJ1Y3Rpb25zDQogIH0NCg=='),c=>c.charCodeAt(0));}
  function correctedStops(stops,settings){const overrides=config(settings).coordinateOverrides||[];return stops.map(s=>{const out={...s};for(const o of overrides)if(str(s.stop_id)===o.stopId&&['stop_lat','stop_lon'].includes(o.field)&&str(s[o.field])===o.before)out[o.field]=o.after;return out;});}
  function coordinateHypotheses(input,settings,model){
    const stops=correctedStops((input.facts||gtfsFacts(input.tables||{})).stops,settings),checks=model.coordinateChecks||[];
    const groups=new Map();
    for(const x of checks){const raw=str(x.original).trim().replace(',','.'),value=Number(raw);if(!Number.isFinite(value)||!value)continue;
      const magnitude=Math.floor(Math.log10(Math.abs(value))),sign=Math.sign(value),prefix=raw.replace(/^[-+]/,'').slice(0,2);
      const k=JSON.stringify([x.field,magnitude,sign,prefix]);if(!groups.has(k))groups.set(k,{field:x.field,magnitude,sign,prefix,items:[]});
      const group=groups.get(k);if(!group.items.some(i=>i.stopId===x.stopId))group.items.push({stopId:x.stopId,description:x.description,before:x.original,lat:stops.find(s=>str(s.stop_id)===x.stopId)?.stop_lat,lon:stops.find(s=>str(s.stop_id)===x.stopId)?.stop_lon});
    }
    return [...groups.values()].map(g=>{const limit=g.field==='stop_lat'?90:180;const rules=[];
      for(let power=-6;power<=6;power++){if(!power)continue;rules.push({id:'scale:'+power,label:'×10^'+power,apply:v=>Number(str(v).replace(',','.'))*10**power});}
      if(g.prefix.length===2&&g.prefix[0]===g.prefix[1]&&/^[0-9]{2}$/.test(g.prefix))rules.push({id:'duplicate-leading-digit',label:'Remove repeated first digit',apply:v=>{const raw=str(v).trim().replace(',','.');return Number(raw.replace(/^([+-]?)([0-9])\2/,'$1$2'));}});
      return {...g,options:rules.map(r=>({id:r.id,label:r.label,changes:g.items.map(i=>({...i,field:g.field,after:r.apply(i.before)}))})).filter(r=>r.changes.every(i=>Number.isFinite(i.after)&&Math.abs(i.after)<=limit&&i.after!==Number(str(i.before).replace(',','.')))).map(r=>({...r,changes:r.changes.map(i=>({...i,after:i.after.toFixed(6)}))}))};});
  }
  function analyze(input,settings){
    const c=config(settings),facts=clone(input.facts||gtfsFacts(input.tables||{})),existing=input.existing||[],issues=[],warn=[],fatal=(code,subject,detail)=>issues.push({code,subject,detail}),warning=(code,subject,detail)=>warn.push({code,subject,detail});
    if(!c.enabled)return {enabled:false,issues:[],warnings:[],places:[],mappings:[],relations:[],timing:[],coverage:[],ready:false};
    facts.stops=correctedStops(facts.stops,c);
    for(const issue of input.additionalIssues||[])fatal(issue.code,issue.subject,issue.detail);
    const recordsSource=records(c.sheets),nodes=new Map(),places=new Map(),byStop=new Map();
    const node=(name,description='',source='')=>{if(!nodes.has(name))nodes.set(name,{node:name,descriptions:[],sources:[]});const n=nodes.get(name);if(description&&!n.descriptions.includes(description))n.descriptions.push(description);if(source&&!n.sources.includes(source))n.sources.push(source);return n;};
    const physical=facts.stops.filter(s=>!s.location_type||str(s.location_type)==='0');
    for(const stop of physical){const id=str(stop.stop_id),code=str(stop.stop_code);if(!trim(id))fatal('MISSING_STOP_ID',id,'GTFS stop_id is empty.');if(byStop.has(id)){fatal(byStop.get(id).stop_code!==stop.stop_code?'CONFLICTING_STOP_ID':'DUPLICATE_STOP_ID',id,'Duplicate GTFS stop_id. Correct the source.');continue;}byStop.set(id,stop);if(!trim(code)){fatal('MISSING_STOP_CODE',id,'No Trapeze node / stop_code.');continue;}if(code!==trim(code))fatal('NODE_WHITESPACE',id,'Surrounding whitespace retained; correct stop_code in source.');node(code,stop.stop_name,'GTFS');if(!places.has(code))places.set(code,{code,description:str(stop.stop_name)||code,stops:[],lat:null,lon:null});places.get(code).stops.push(id);}
    for(const r of recordsSource){node(r.from,r.fromDescription,r.role);node(r.to,r.toDescription,r.role);}
    const garageSet=new Set(c.garages),garageCandidates=[...nodes.values()].filter(n=>n.sources.includes('Garage'));
    for(const g of garageSet)if(!garageCandidates.some(n=>n.node===g))fatal('UNKNOWN_GARAGE',g,'Selected garage is absent from Garage sheet.');
    const targetCodes=[...places.keys()],normalized=new Map();for(const code of targetCodes){const k=key(code);if(!normalized.has(k))normalized.set(k,[]);normalized.get(k).push(code);}
    const similarity=(a,b)=>{const words=x=>new Set(key(x).replace(/[^A-Z0-9 ]/g,' ').split(/\s+/).filter(w=>w.length>1));const x=words(a),y=words(b);return x.size&&y.size?2*[...x].filter(w=>y.has(w)).length/(x.size+y.size):0;};
    const mappings=[];
    for(const n of nodes.values()){
      const manual=c.mappings[n.node],isGarage=garageSet.has(n.node);let target='',status='UNRESOLVED',confidence=0,approved=false;
      if(manual?.approved){target=str(manual.target);status='CONFIRMED_ALIAS';approved=true;confidence=1;}
      else if(isGarage){
        target=str(c.garageCodes[n.node]||c.aliases[n.node]||'');
        if(!target){const matches=existing.filter(p=>key(p.id)===key(n.node)||n.descriptions.some(d=>key(d)&&key(d)===key(p.description)));const codes=[...new Set(matches.map(p=>str(p.id)))];if(codes.length===1){target=codes[0];confidence=1;}}
        status=target?'PROPOSED_ALIAS':'UNRESOLVED';
      }
      else if(places.has(n.node)){target=n.node;status='EXACT';approved=true;confidence=1;}
      else if(normalized.get(key(n.node))?.length===1){target=normalized.get(key(n.node))[0];status='CASE_NORMALIZED';approved=true;confidence=1;}
      else if(normalized.get(key(n.node))?.length>1){status='CONFLICT';}
      else if(c.aliases[n.node]){target=str(c.aliases[n.node]);status='CONFIRMED_ALIAS';approved=true;confidence=1;}
      else if(/^A-/i.test(trim(n.node))&&normalized.get(key(trim(n.node).slice(2)))?.length===1){target=normalized.get(key(trim(n.node).slice(2)))[0];status='PROPOSED_ALIAS';confidence=.8;}
      else {const ranked=[...places.values(),...existing.map(p=>({code:p.id,description:p.description}))].map(p=>({code:p.code,score:Math.max(0,...n.descriptions.map(d=>similarity(d,p.description)))})).sort((a,b)=>b.score-a.score);if(ranked[0]?.score>=.45){target=ranked[0].code;status='DESCRIPTION_MATCH';confidence=ranked[0].score;}}
      if(manual&&!manual.approved){target=str(manual.target);approved=false;status='PROPOSED_ALIAS';}
      if(approved&&!validCode(target)){status='CONFLICT';approved=false;fatal('INVALID_PLACE_CODE',n.node,'Place code must contain 1–8 letters, digits, spaces, _ or -. No truncation.');}
      if(!trim(n.node)){status='CONFLICT';approved=false;}
      const m={...n,target,status,confidence,approved,garage:isGarage};mappings.push(m);
      if(!approved)fatal('MAPPING_'+status,n.node,target||'Choose a HASTUS place.');
    }
    const lookup=new Map(mappings.map(m=>[m.node,m]));
    for(const m of mappings){if(m.approved&&!m.garage&&!places.has(m.node)&&![...places.keys()].some(n=>lookup.get(n)?.approved&&lookup.get(n).target===m.target))fatal('NODE_ABSENT_GTFS',m.node,'Not a selected garage and no matching GTFS node.');}
    for(const m of mappings.filter(m=>m.garage&&m.approved)){if(mappings.some(n=>n!==m&&n.approved&&key(n.target)===key(m.target)&&n.target!==m.target))fatal('PLACE_CASE_COLLISION',m.target,'Garage/place codes differ only by case.');}
    // Node codes stay distinct until a user explicitly approves a merge/rename.
    const generated=new Map();
    for(const p of places.values()){
      const m=lookup.get(p.code);if(!m?.approved)continue;const code=m.target;
      if(!generated.has(code))generated.set(code,{code,description:p.description,stops:[],originalNodes:[],lat:null,lon:null,existing:false});const g=generated.get(code);g.stops.push(...p.stops);g.originalNodes.push(p.code);
      for(const id of p.stops){const stop=byStop.get(id),old=existing.filter(x=>(x.stopIds||[]).includes(id)),parents=[...new Set([trim(stop.parent_station),...old.map(x=>x.id)].filter(Boolean))];if(parents.some(x=>x!==code)&&c.assignmentApprovals[id]!==code)fatal('EXISTING_ASSIGNMENT',id,parents.join(' / ')+' → '+code+' requires approval.');}
    }
    // Propose decimal shifts only for out-of-range numeric coordinates.
    // In-range values cannot be diagnosed without a trusted geographic reference.
    const coordinateChecks=[];
    for(const stop of physical)for(const [field,limit] of [['stop_lat',90],['stop_lon',180]]){
      const original=str(stop[field]),raw=trim(original),value=Number(raw.replace(',','.'));
      if(!raw||!Number.isFinite(value)||Math.abs(value)<=limit)continue;
      const candidates=[];
      for(let shift=1;shift<=8;shift++){const proposed=value/10**shift;if(Math.abs(proposed)<=limit&&Math.abs(proposed)>=1)candidates.push({shift,value:proposed});}
      if(!candidates.length)continue;
      const detail=field+' = '+original+'; possible decimal shifts: '+candidates.map(x=>x.value.toFixed(6)+' (÷10^'+x.shift+')').join(' / ')+'. Verify against the source; no automatic correction.';
      coordinateChecks.push({stopId:str(stop.stop_id),description:str(stop.stop_name),field,original,candidates});
      warning('COORDINATE_DECIMAL_SHIFT',str(stop.stop_id),detail);
    }
    // Infer a reference area only when a clear majority forms a compact network.
    const numeric=v=>trim(v)===''?NaN:Number(str(v).replace(',','.'));
    const geographic=physical.map(s=>({s,lat:numeric(s.stop_lat),lon:numeric(s.stop_lon)})).filter(p=>Number.isFinite(p.lat)&&Number.isFinite(p.lon)&&Math.abs(p.lat)<=90&&Math.abs(p.lon)<=180&&!(p.lat===0&&p.lon===0));
    const median=values=>{const a=[...values].sort((a,b)=>a-b);return (a[Math.floor((a.length-1)/2)]+a[Math.floor(a.length/2)])/2;};
    const km=(a,b)=>{const rad=Math.PI/180,dlat=(b.lat-a.lat)*rad,dlon=(b.lon-a.lon)*rad,h=Math.sin(dlat/2)**2+Math.cos(a.lat*rad)*Math.cos(b.lat*rad)*Math.sin(dlon/2)**2;return 12742*Math.asin(Math.sqrt(Math.min(1,h)));};
    if(geographic.length>=5){
      const centre={lat:median(geographic.map(p=>p.lat)),lon:median(geographic.map(p=>p.lon))};
      const core=geographic.filter(p=>km(p,centre)<=100);
      if(core.length>=4&&core.length/geographic.length>=.7){
        const distances=core.map(p=>km(p,centre)).sort((a,b)=>a-b);
        const radius=Math.max(10,distances[Math.floor((distances.length-1)*.95)]*1.5);
        for(const p of geographic){const originalDistance=km(p,centre);if(originalDistance<=Math.max(100,radius*3))continue;
          for(const [field,axis,limit] of [['stop_lat','lat',90],['stop_lon','lon',180]]){
            const candidates=[];
            for(let shift=-6;shift<=6;shift++){if(!shift)continue;const value=p[axis]*10**shift;if(Math.abs(value)>limit)continue;const distance=km({...p,[axis]:value},centre);if(distance<=radius&&distance<originalDistance/10)candidates.push({shift,value,distanceKm:distance});}
            if(!candidates.length)continue;
            coordinateChecks.push({stopId:str(p.s.stop_id),description:str(p.s.stop_name),field,original:str(p.s[field]),candidates,method:'NETWORK_DECIMAL_SHIFT',originalDistanceKm:originalDistance});
            warning('COORDINATE_DECIMAL_SHIFT',str(p.s.stop_id),field+' = '+p.s[field]+'; '+Math.round(originalDistance)+' km from network centre. Possible values: '+candidates.map(x=>x.value.toFixed(6)+' (×10^'+x.shift+')').join(' / ')+'. Verify against source; no automatic correction.');
          }
        }
      }
    }
    for(const g of generated.values()){
      const e=existing.filter(x=>key(x.id)===key(g.code));g.existing=e.length>0;if(e.length&&!g.originalNodes.every(n=>c.mappings[n]?.approved&&c.mappings[n]?.target===g.code))fatal('EXISTING_PLACE_CONFLICT',g.code,'Existing HASTUS place: confirm reuse in mapping table.');
      const coords=g.stops.map(id=>byStop.get(id)).filter(s=>trim(s.stop_lat)!==''&&trim(s.stop_lon)!==''&&Number.isFinite(+s.stop_lat)&&Math.abs(+s.stop_lat)<=90&&Number.isFinite(+s.stop_lon)&&Math.abs(+s.stop_lon)<=180);if(coords.length){g.lat=coords.reduce((v,s)=>v+(+s.stop_lat),0)/coords.length;g.lon=coords.reduce((v,s)=>v+(+s.stop_lon),0)/coords.length;}else fatal('PLACE_COORDINATES',g.code,'No valid coordinates to create GTFS parent station.');
      if(facts.stops.some(s=>key(s.stop_id)===key(g.code)&&str(s.location_type)!=='1'))fatal('STOP_PLACE_ID_COLLISION',g.code,'Place code collides with a physical Stop ID.');
    }
    const collisions=new Map();for(const g of generated.values()){if(collisions.has(key(g.code)))fatal('PLACE_CASE_COLLISION',g.code,'HASTUS codes differ only by case.');collisions.set(key(g.code),g.code);}
    for(const m of mappings.filter(m=>m.garage&&m.approved))if(!generated.has(m.target))generated.set(m.target,{code:m.target,description:m.descriptions[0]||m.target,stops:[],originalNodes:[m.node],lat:null,lon:null,garage:true,existing:existing.some(p=>p.id===m.target)});
    const periods=c.periods.map(p=>({...p,ranges:ranges(p).map(r=>({...r,startMinute:time(r.start),endMinute:time(r.end)}))}));if(periods.length!==3)fatal('PERIOD_COUNT','HASTUS','Exactly three configurable variations.');
    const intervals=[];
    periods.forEach(p=>{if(!trim(p.name)||/[;\r\n]/.test(p.name))fatal('INVALID_VARIATION_NAME',p.name,'Provide a name without semicolons or line breaks.');if(!p.ranges.length)fatal('INVALID_PERIOD',p.name,'At least one interval is required.');for(const r of p.ranges){if(r.startMinute===null||r.endMinute===null||r.startMinute>r.endMinute||r.endMinute>1439||!Number.isInteger(r.startMinute)||!Number.isInteger(r.endMinute))fatal('INVALID_PERIOD',p.name,'HASTUS intervals must be within 00:00–23:59.');for(const q of intervals)if(r.startMinute<=q.endMinute&&r.endMinute>=q.startMinute)fatal('OVERLAPPING_VARIATIONS',p.name,q.name);intervals.push({...r,name:p.name});}});
    if(!/^[A-Za-z0-9_-]{1,32}$/.test(c.version))fatal('VERSION','HASTUS','Provide one consistent version identifier.');
    if(!c.sheets.some(s=>s.role==='Garage')||!c.sheets.some(s=>s.role==='Interline'))fatal('SHEETS','Matrix','Select Garage and Interline sheets.');
    for(const s of c.sheets.filter(s=>['Garage','Interline'].includes(s.role))){for(const f of fields)if(!Number.isInteger(s.mapping?.[f])||s.mapping[f]<0)fatal('COLUMN_MAPPING',s.name,f);}
    if(!recordsSource.length)fatal('EMPTY_MATRIX','Matrix','Import the Excel deadhead matrix.');
    const endpointNodes=new Set(facts.stops.filter(s=>facts.stats.some(t=>t.id===str(s.stop_id)&&(t.starts.length||t.ends.length))).map(s=>str(s.stop_code)));
    const endpointPlaces=new Set([...endpointNodes].map(n=>lookup.get(n)).filter(m=>m?.approved).map(m=>m.target));
    const isEndpoint=n=>endpointNodes.has(n)||(lookup.get(n)?.approved&&endpointPlaces.has(lookup.get(n).target));
    const includeRecord=r=>{const a=isEndpoint(r.from),b=isEndpoint(r.to),ga=garageSet.has(r.from),gb=garageSet.has(r.to);return (a&&b)||(ga&&b)||(a&&gb);};
    const activeRecords=c.endpointDeadheadsOnly?recordsSource.filter(includeRecord):recordsSource;
    const matrixScope={enabled:!!c.endpointDeadheadsOnly,includedRows:activeRecords.length,excludedRows:recordsSource.filter(r=>!activeRecords.includes(r)).map(r=>r.id),nodes:[...new Set(activeRecords.flatMap(r=>[r.from,r.to]))]};
    if(c.endpointDeadheadsOnly&&!endpointNodes.size)fatal('NO_GTFS_ENDPOINTS','GTFS','No GTFS trip endpoints could be established; check trips and stop sequences.');
    if(c.endpointDeadheadsOnly&&!activeRecords.length)fatal('EMPTY_FILTERED_MATRIX','Matrix','No deadhead rows match the selected trip endpoints and garages.');
    const buckets=new Map();for(const r of activeRecords){const a=lookup.get(r.from),b=lookup.get(r.to);if(!a?.approved||!b?.approved)continue;const pair=JSON.stringify([a.target,b.target]);if(!buckets.has(pair))buckets.set(pair,[]);buckets.get(pair).push(r);}
    const relations=[];
    for(const [id,rows]of buckets){const [from,to]=JSON.parse(id),warnings=[],errors=[],add=(code)=>{if(!warnings.includes(code))warnings.push(code);};
      const valid=rows.filter(r=>r.duration!==null&&r.duration>=0&&r.start!==null&&r.end!==null&&r.start>=0&&r.end>=r.start&&r.distance!==null&&Number.isFinite(r.distance)&&r.distance>=0);
      if(valid.length!==rows.length)errors.push('INVALID_SOURCE_VALUE');
      for(const r of valid){if(r.end>1439||r.start>1439)add('EXTENDED_TIME_COVERAGE');if(!Number.isInteger(r.duration))add('FRACTIONAL_MINUTES');}
      const bases=valid.filter(r=>r.start===0&&r.end>=1439),baseValues=[...new Set(bases.map(r=>r.duration))];let base=baseValues.length===1?baseValues[0]:valid.length?Math.min(...valid.map(r=>r.duration)):null;
      if(baseValues.length>1)add('CONFLICTING_BASES');const baseSource=bases.length?'ORIGINAL':'MINIMUM_FALLBACK';if(!bases.length)add('MINIMUM_FALLBACK');
      const distanceValues=[...new Set(valid.map(r=>r.distance))];if(distanceValues.length>1)add('DISTANCE_CONFLICT');
      const values=periods.map(p=>{const match=valid.filter(r=>p.ranges.some(interval=>r.start<=interval.endMinute&&r.end>=interval.startMinute)),v=[...new Set(match.map(r=>r.duration))];return v.length===1?v[0]:base;});
      for(let i=0;i<valid.length;i++)for(const b of valid.slice(i+1)){const a=valid[i];if(a.start<=b.end&&a.end>=b.start){add('OVERLAPPING_SOURCE_PERIODS');if(a.duration!==b.duration)add('CONFLICTING_DURATIONS');}}
      if(new Set(rows.map(r=>JSON.stringify([r.from,r.to]))).size>1)add('MAPPING_COLLISION');
      // Compare every minute of the representable day. Gaps and differences require review.
      let mismatch=false;for(let minute=0;minute<1440&&!mismatch;minute++){const actual=[...new Set(valid.filter(r=>r.start<=minute&&r.end>=minute).map(r=>r.duration))],pi=periods.findIndex(p=>p.ranges.some(interval=>minute>=interval.startMinute&&minute<=interval.endMinute)),proposed=pi<0?base:values[pi];if(actual.length!==1||actual[0]!==proposed)mismatch=true;}if(mismatch)add('UNREPRESENTABLE_INTERVALS');
      const fingerprint=JSON.stringify({rows:rows.map(r=>[r.id,r.from,r.to,r.start,r.end,r.duration,r.distance]),periods:c.periods,from,to}),resolution=c.relations[id],approved=Boolean(resolution?.approved&&resolution.fingerprint===fingerprint&&trim(resolution.note));
      let distance=distanceValues.length?distanceValues[0]:null;
      if(approved){base=duration(resolution.base);distance=Number(resolution.distance);for(let i=0;i<3;i++)values[i]=duration(resolution.variations?.[i]);}
      if(base===null||!Number.isInteger(base)||base<0)errors.push('BASE_REQUIRED_INTEGER_MINUTES');if(distance===null||!Number.isFinite(distance)||distance<0||approved&&trim(resolution.distance)==='')errors.push('DISTANCE_REQUIRED');if(values.some(v=>v===null||!Number.isInteger(v)||v<0))errors.push('VARIATION_REQUIRED_INTEGER_MINUTES');
      const autoAcceptedExtended=warnings.length===1&&warnings[0]==='EXTENDED_TIME_COVERAGE'&&errors.length===0;
      if(warnings.some(w=>!['MINIMUM_FALLBACK','OVERLAPPING_SOURCE_PERIODS','MAPPING_COLLISION'].includes(w))&&!approved&&!autoAcceptedExtended)errors.push('REVIEW_REQUIRED');
      // Invalid raw rows may only be replaced through an explicit, documented resolution.
      if(approved){const ix=errors.indexOf('INVALID_SOURCE_VALUE');if(ix>=0)errors.splice(ix,1);}
      const relation={id,from,to,base,baseSource,variations:values,distance,rows,warnings,errors,approved:approved||autoAcceptedExtended,autoAcceptedExtended,fingerprint,resolutionNote:approved?resolution.note:autoAcceptedExtended?'Automatically accepted: source coverage beyond 23:59 omitted; durations within 00:00–23:59 match exactly.':''};relations.push(relation);errors.forEach(code=>fatal(code,from+' → '+to,rows.map(r=>r.id).join(', ')));warnings.forEach(code=>warning(code,from+' → '+to,approved?'Confirmed: '+resolution.note:autoAcceptedExtended?relation.resolutionNote:'Review source records.'));
    }
    const stats=new Map(facts.stats.map(s=>[s.id,s])),stopPlace=id=>lookup.get(str(byStop.get(id)?.stop_code))?.approved?lookup.get(str(byStop.get(id)?.stop_code)).target:'';
    const timing=facts.stats.filter(s=>s.timing).map(s=>({...s,stopCode:str(byStop.get(s.id)?.stop_code),description:str(byStop.get(s.id)?.stop_name),place:stopPlace(s.id),existing:existing.filter(p=>(p.stopIds||[]).includes(s.id)).map(p=>p.id).join(' / ')}));
    // Trip usage is independent of timing-point status. Only exact nodes or
    // confirmed shared-place mappings contribute; uncertain suggestions do not.
    const usageByNode=new Map();for(const stop of facts.stops){const node=str(stop.stop_code),stat=stats.get(str(stop.stop_id));if(!stat)continue;if(!usageByNode.has(node))usageByNode.set(node,{start:false,end:false,intermediate:false});const u=usageByNode.get(node);u.start ||= stat.starts.length>0;u.end ||= stat.ends.length>0;u.intermediate ||= stat.intermediate>0;}
    for(const m of mappings){let u=usageByNode.get(m.node),inferred=false;if(!u&&m.approved){const matches=mappings.filter(n=>n.approved&&n.target===m.target&&usageByNode.has(n.node));if(matches.length){u={start:false,end:false,intermediate:false};for(const n of matches){const v=usageByNode.get(n.node);u.start ||= v.start;u.end ||= v.end;u.intermediate ||= v.intermediate;}inferred=true;}}m.tripUsage={...(u||{start:false,end:false,intermediate:false}),viaConfirmedMapping:inferred};}
    const coverageMap=new Map();for(const s of timing.filter(s=>s.starts.length||s.ends.length)){if(!coverageMap.has(s.place))coverageMap.set(s.place,{place:s.place,stops:[],trips:new Set(),starts:0,ends:0});const v=coverageMap.get(s.place);v.stops.push(s.id);s.starts.concat(s.ends).forEach(t=>v.trips.add(t));v.starts+=s.starts.length;v.ends+=s.ends.length;}
    const coverage=[...coverageMap.values()].map(v=>{const incoming=relations.filter(r=>r.to===v.place),outgoing=relations.filter(r=>r.from===v.place),missing=(v.starts>0&&!incoming.length)||(v.ends>0&&!outgoing.length);return {...v,trips:[...v.trips],incoming:incoming.length,outgoing:outgoing.length,usableIncoming:incoming.filter(r=>!r.errors.length).length,usableOutgoing:outgoing.filter(r=>!r.errors.length).length,status:missing?'POTENTIAL_MISSING_COVERAGE':'COVERED',relations:[...new Set([...incoming,...outgoing].map(r=>r.id))].length};});
    for(const i of facts.issues)warning(i.code,i.subject,i.detail);if(!facts.timepointKnown)fatal('TIMEPOINT_FIELD','GTFS','timepoint is required; timing status not guessed.');
    for(const s of facts.stats)if(!byStop.has(s.id))fatal('UNKNOWN_STOP',s.id,'Referenced by stop_times.txt but absent from physical stops.');
    const blockMovements=[],tripById=new Map(facts.trips.map(t=>[str(t.trip_id),t])),blocks=new Map();for(const e of facts.endpoints){const t=tripById.get(e.trip);if(!trim(t?.block_id)||!trim(t.service_id)||e.start===null||e.end===null||e.end<e.start)continue;const k=JSON.stringify([t.service_id,t.block_id]);if(!blocks.has(k))blocks.set(k,[]);blocks.get(k).push(e);}
    for(const [block,items]of blocks){if(facts.hasFrequencies){warning('FREQUENCY_BLOCK',block,'Frequency-based service: required movements are not inferred.');continue;}items.sort((a,b)=>a.start-b.start);if(items.some((e,i)=>i&&e.start<items[i-1].end)){warning('AMBIGUOUS_BLOCK',block,'Overlapping trips: no confirmed movement inferred.');continue;}for(let i=1;i<items.length;i++){const a=items[i-1],b=items[i],from=stopPlace(a.last),to=stopPlace(b.first);if(!from||!to||from===to)continue;const relation=relations.find(r=>r.from===from&&r.to===to);if(!relation)blockMovements.push({from,to,previousTrip:a.trip,nextTrip:b.trip,block,status:'CONFIRMED_MISSING_OPERATIONAL_LINK'});}}
    return {enabled:true,places:[...generated.values()],stopMappings:physical.map(s=>({stop_id:str(s.stop_id),original_stop_code:str(s.stop_code),original_node:str(s.stop_code),place:stopPlace(str(s.stop_id)),status:lookup.get(str(s.stop_code))?.status||'UNRESOLVED',existing:existing.filter(p=>(p.stopIds||[]).includes(str(s.stop_id))).map(p=>p.id).join(' / '),validation:issues.some(i=>i.subject===str(s.stop_id))?'ERROR':'CHECKED'})),mappings,garageCandidates,relations,timing,coverage,blockMovements,coordinateChecks,matrixScope,issues,warnings:warn,records:recordsSource,ready:issues.length===0,summary:{timing:timing.length,endpoints:timing.filter(s=>s.starts.length||s.ends.length).length,covered:coverage.filter(c=>c.status==='COVERED').length,uncovered:coverage.filter(c=>c.status!=='COVERED').length,relations:relations.length,affectedTrips:new Set(coverage.filter(c=>c.status!=='COVERED').flatMap(c=>c.trips)).size}};
  }
  // These checks concern GTFS output only; all mapping and matrix errors remain blocking.
  function intermediateReview(model){
    const nodes=model.mappings.filter(m=>!m.approved&&!m.garage&&(!model.matrixScope?.enabled||model.matrixScope.nodes.includes(m.node))&&m.tripUsage?.intermediate&&!m.tripUsage.start&&!m.tripUsage.end&&model.timing.some(t=>t.stopCode===m.node));
    const names=new Set(nodes.map(m=>m.node));
    return {nodes:nodes.map(m=>m.node),omittedRecords:model.records.filter(r=>names.has(r.from)||names.has(r.to)).map(r=>r.id)};
  }
  function deadheadIssues(model){const gtfsOnly=new Set(['PLACE_COORDINATES','EXISTING_ASSIGNMENT','STOP_PLACE_ID_COLLISION','TIMEPOINT_FIELD','UNKNOWN_STOP']);const optional=new Set(intermediateReview(model).nodes);return model.issues.filter(i=>!(model.matrixScope?.enabled&&(i.code.startsWith('MAPPING_')||['INVALID_PLACE_CODE','NODE_ABSENT_GTFS'].includes(i.code))&&!model.matrixScope.nodes.includes(i.subject))&&!gtfsOnly.has(i.code)&&!(i.code.startsWith('MAPPING_')&&optional.has(i.subject)));}
  function csv(headers,rows){const cell=v=>'"'+str(typeof v==='object'?JSON.stringify(v):v).replace(/"/g,'""')+'"';return '\ufeff'+[headers.map(cell).join(';'),...rows.map(row=>headers.map(h=>cell(row[h])).join(';'))].join('\r\n');}
  function exportTxt(model,settings,confirmation=null){if(model.enabled){const review=intermediateReview(model);if(review.nodes.length&&confirmation!==JSON.stringify(review))throw Error('Confirm intermediate timing-point exclusions before export.');}if(!model.enabled||!model.relations.length||deadheadIssues(model).length)throw Error('Trapeze: resolve deadhead errors before matrix export.');const c=config(settings),clock=v=>{const m=time(v);if(m===null||m<0||m>1439||!Number.isInteger(m))throw Error('HASTUS time must be within 00:00–23:59');const h=Math.floor(m/60);return (h%12||12)+String(m%60).padStart(2,'0')+(h<12?'a':'p');};if(/[;\r\n]/.test(c.versionDescription))throw Error('Invalid version description');
    const header=['deadhead_version',c.version,c.versionDescription,...c.periods.map(p=>p.name),'','','','','CSCHED','0',''].join(';'),lines=[header];c.periods.forEach((p,i)=>{if(!trim(p.name)||/[;\r\n]/.test(p.name))throw Error('Invalid variation name');ranges(p).forEach(r=>lines.push(['deadhead_version_interval','1',i+1,clock(r.start),clock(r.end)].join(';')));});
    for(const r of model.relations){const fields=Array(22).fill('');fields[0]='linkdt';fields[1]=c.version;fields[2]=r.from;fields[3]=r.to;for(let v=0;v<4;v++){fields[5+4*v]=str(v===0?r.base:r.variations[v-1]);fields[6+4*v]=str(r.distance);fields[7+4*v]='2';}lines.push(fields.join(';'));}return lines.join('\r\n')+'\r\n';
  }
  return {defaults,config,ranges,validCode,time,duration,detect,fields,records,gtfsFacts,analyze,deadheadImportScript,coordinateHypotheses,correctedStops,deadheadIssues,intermediateReview,csv,exportTxt};
}
if(typeof module!=='undefined'&&module.exports)module.exports=trapezeImportTools;
