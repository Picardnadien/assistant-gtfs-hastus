const assert=require('node:assert/strict'),tools=require('../trapeze-import.js')();
const copy=v=>JSON.parse(JSON.stringify(v));
const headers=['FromNode','FromNodeName','ToNode','ToNodeName','FromTime','ToTime','Time','Distance'];
const sheet=(name,rows)=>({name,role:name,header:0,mapping:tools.detect([headers]).map,rows:[headers,...rows]});
const row=(from,to,start='00:00',end='23:59',duration=10,distance=3)=>[from,from+' terminal',to,to+' terminal',start,end,duration,distance];
function fixture(){return {tables:{stops:{rows:[{stop_id:'001',stop_code:'Alpha',stop_name:'Alpha terminal',stop_lat:'45',stop_lon:'-75'},{stop_id:'002',stop_code:'Beta',stop_name:'Beta terminal',stop_lat:'45.01',stop_lon:'-75'},{stop_id:'003',stop_code:'Alpha',stop_name:'Alpha bay 2',stop_lat:'45.001',stop_lon:'-75'}]},times:{headers:['timepoint','stop_sequence'],rows:[{trip_id:'t',stop_id:'002',stop_sequence:'20',timepoint:'1'},{trip_id:'t',stop_id:'003',stop_sequence:'10',timepoint:'1'},{trip_id:'t',stop_id:'001',stop_sequence:'0',timepoint:'1'}]},trips:{rows:[]}},existing:[]};}
function settings(){return {...tools.defaults(),enabled:true,sheets:[sheet('Garage',[row('Alpha','Beta')]),sheet('Interline',[row('Beta','Alpha')])]};}
const input=fixture(),original=copy(input),c=settings(),m=tools.analyze(input,c);
assert.equal(tools.analyze(input,{enabled:false}).enabled,false);
assert(m.ready,JSON.stringify(m.issues));assert.equal(m.places.length,2);assert.deepEqual(m.places[0].stops,['001','003']);assert.equal(m.places[0].code,'Alpha');assert.deepEqual(input,original);
assert.equal(m.timing.find(x=>x.id==='001').starts.length,1);assert.equal(m.timing.find(x=>x.id==='002').ends.length,1);assert.equal(m.timing.find(x=>x.id==='003').intermediate,1);assert.equal(m.summary.endpoints,2);
const errors=(i,s=c)=>tools.analyze(i,s).issues.map(x=>x.code);
let i=fixture();i.tables.stops.rows.push({...i.tables.stops.rows[0],stop_code:'Other'});assert(errors(i).includes('CONFLICTING_STOP_ID'));
i=fixture();i.tables.stops.rows[0].stop_code='';assert(errors(i).includes('MISSING_STOP_CODE'));
i=fixture();i.tables.stops.rows[0].stop_code='LONGERTHAN8';assert(errors(i).includes('INVALID_PLACE_CODE'));
i=fixture();i.tables.times.rows[0].stop_sequence='bad';assert(tools.analyze(i,c).warnings.some(w=>w.code==='INVALID_SEQUENCE'));assert.equal(tools.analyze(i,c).summary.endpoints,0);
let cfg=settings();cfg.sheets[1].rows.push(row('A-Alpha','Beta'));let a=tools.analyze(input,cfg);assert.equal(a.mappings.find(n=>n.node==='A-Alpha').status,'PROPOSED_ALIAS');assert(!a.ready);cfg.mappings['A-Alpha']={target:'Alpha',approved:true};a=tools.analyze(input,cfg);assert.equal(a.mappings.find(n=>n.node==='A-Alpha').status,'CONFIRMED_ALIAS');assert(a.relations.some(r=>r.warnings.includes('MAPPING_COLLISION')));
cfg=settings();cfg.sheets[0].rows.push(row('WGarag21','Alpha'),row('PRTC Gar','Beta'));a=tools.analyze(input,cfg);assert.equal(a.mappings.filter(m=>m.garage).length,0);cfg.garages=['WGarag21','PRTC Gar'];a=tools.analyze(input,cfg);assert.equal(a.mappings.find(m=>m.node==='WGarag21').target,'');cfg.mappings.WGarag21={target:'GARMAN',approved:true};cfg.mappings['PRTC Gar']={target:'GARWOO',approved:true};a=tools.analyze(input,cfg);assert(a.ready,JSON.stringify(a.issues));assert(a.places.find(p=>p.code==='GARMAN').garage);assert.equal(a.stopMappings.length,3);assert.deepEqual(tools.config(JSON.parse(JSON.stringify(cfg))),cfg);
cfg=settings();cfg.sheets[1].rows=[headers,row('Beta','Alpha','05:00','07:30',15),row('Beta','Alpha','16:01','23:59',20)];a=tools.analyze(input,cfg);let r=a.relations.find(r=>r.from==='Beta');assert.equal(r.base,15);assert.equal(r.baseSource,'MINIMUM_FALLBACK');assert(r.errors.includes('REVIEW_REQUIRED'));assert.throws(()=>tools.exportTxt(a,cfg));
cfg.relations[r.id]={base:15,variations:[15,20,20],distance:3,note:'Reviewed source gaps',approved:true,fingerprint:r.fingerprint};a=tools.analyze(input,cfg);assert(a.ready);cfg.periods[0].end='08:00';assert(!tools.analyze(input,cfg).ready,'changing periods invalidates confirmation');
cfg=settings();cfg.sheets[1].rows.push(row('Beta','Alpha','00:00','36:00',30));a=tools.analyze(input,cfg);r=a.relations.find(r=>r.from==='Beta');for(const w of ['EXTENDED_TIME_COVERAGE','OVERLAPPING_SOURCE_PERIODS','CONFLICTING_DURATIONS','CONFLICTING_BASES'])assert(r.warnings.includes(w));assert(!a.ready);
assert.equal(tools.time(1.5,true),2160);assert.equal(tools.duration('1h05'),65);assert.equal(tools.duration(''),null);assert.equal(tools.time('24:00'),1440);cfg=settings();cfg.periods[0].end='24:00';assert(errors(input,cfg).includes('INVALID_PERIOD'));
cfg=settings();cfg.periods[1].start='07:30';assert(errors(input,cfg).includes('OVERLAPPING_VARIATIONS'));
i=fixture();i.existing=[{id:'Alpha',description:'Old Alpha',stopIds:['001']}];assert(errors(i).includes('EXISTING_PLACE_CONFLICT'));cfg=settings();cfg.mappings.Alpha={target:'Alpha',approved:true};assert(tools.analyze(i,cfg).ready);
i=fixture();i.tables.stops.rows[0].parent_station='OLD';assert(errors(i).includes('EXISTING_ASSIGNMENT'));cfg=settings();cfg.assignmentApprovals['001']='Alpha';assert(tools.analyze(i,cfg).ready);
const txt=tools.exportTxt(m,c),lines=txt.trim().split(/\r?\n/);assert(lines[0].startsWith('deadhead_version;2701_B;'));const links=lines.filter(l=>l.startsWith('linkdt'));assert.equal(links.length,2);for(const line of links){const f=line.split(';');assert.equal(f.length,22);assert.equal(f[1],'2701_B');for(const offset of [5,9,13,17]){assert.equal(f[offset],'10');assert.equal(f[offset+1],'3');assert.equal(f[offset+2],'2');}}assert(!txt.includes('2400'));assert.deepEqual(tools.detect([['title'],headers]).map,tools.detect([headers]).map);
console.log('PASS Trapeze: optional mode, grouping, IDs, aliases, garages, timing endpoints, periods, collisions, export gate, TXT slots and persisted approvals.');
// Multiple intervals retain the same variation index and custom names.
cfg=settings();cfg.periods[0]={name:'Morning peak',ranges:[{start:'05:00',end:'07:30'},{start:'09:00',end:'10:00'}]};
a=tools.analyze(input,cfg);assert(a.ready,JSON.stringify(a.issues));
let multi=tools.exportTxt(a,cfg);assert(multi.split('\r\n')[0].includes(';Morning peak;PM;EVENING;'));
assert(multi.includes('deadhead_version_interval;1;1;900a;1000a'));
assert.equal(multi.split('\r\n').filter(x=>x.startsWith('deadhead_version_interval;1;1;')).length,2);
assert.deepEqual(tools.config(JSON.parse(JSON.stringify(cfg))),cfg);
cfg.periods[0].ranges[1].start='07:30';assert(errors(input,cfg).includes('OVERLAPPING_VARIATIONS'));
cfg.periods[0].ranges[1]={start:'23:00',end:'24:00'};assert(errors(input,cfg).includes('INVALID_PERIOD'));
cfg.periods[0].ranges=[];assert(errors(input,cfg).includes('INVALID_PERIOD'));
cfg.periods[0].name='Bad;name';assert(errors(input,cfg).includes('INVALID_VARIATION_NAME'));
console.log('PASS variation names, repeated intervals, legacy settings, overlap, day bounds and persistence');
const usage=tools.analyze(fixture(),settings()).mappings;
assert.equal(usage.find(m=>m.node==='Alpha').tripUsage.start,true);
assert.equal(usage.find(m=>m.node==='Alpha').tripUsage.intermediate,true);
assert.equal(usage.find(m=>m.node==='Beta').tripUsage.end,true);
const nonTp=fixture();nonTp.tables.times.rows.forEach(r=>r.timepoint='0');
assert.equal(tools.analyze(nonTp,settings()).mappings.find(m=>m.node==='Beta').tripUsage.end,true);
console.log('PASS node trip usage aggregation, mixed roles and non-TP endpoint');
// A matrix-only export does not create GTFS stations or change stop assignments.
{
 const source=fixture(),config=settings();
 for(const stop of source.tables.stops.rows){stop.stop_lat='';stop.stop_lon='';stop.parent_station='OLD';}
 const result=tools.analyze(source,config);
 assert(!result.ready,'combined GTFS validation must remain blocked');
 assert(result.issues.some(i=>i.code==='PLACE_COORDINATES'));
 assert(result.issues.some(i=>i.code==='EXISTING_ASSIGNMENT'));
 assert.equal(tools.deadheadIssues(result).length,0);
 assert.equal(tools.exportTxt(result,config),txt,'coordinates and GTFS assignments do not change the matrix');
 config.version='';
 assert.throws(()=>tools.exportTxt(tools.analyze(source,config),config));
 config.version='2701_B';config.sheets[1].rows.push(row('Unmapped','Alpha'));
 assert.throws(()=>tools.exportTxt(tools.analyze(source,config),config),'unconfirmed mappings still block');
 assert.throws(()=>tools.exportTxt(tools.analyze(source,{enabled:false}),config));
 console.log('PASS matrix-only export: missing coordinates and GTFS assignments allowed; GTFS gate, version and mapping gates retained');
}
{
 const source=fixture(),config=settings();source.tables.stops.rows[0].stop_lat='38886027';source.tables.stops.rows[0].stop_lon='-77021999';
 const before=copy(source),result=tools.analyze(source,config);
 assert.equal(result.coordinateChecks.length,2);
 assert(result.coordinateChecks[0].candidates.some(c=>c.value===38.886027));
 assert(result.coordinateChecks[1].candidates.some(c=>c.value===-77.021999));
 assert.deepEqual(source,before);
 assert.equal(tools.deadheadIssues(result).length,0);
 assert(tools.exportTxt(result,config).includes('linkdt;'));
 assert.equal(tools.analyze(fixture(),config).coordinateChecks.length,0);
 console.log('PASS decimal offset proposals, source preservation and independent matrix export');
}
{
 const source=fixture(),config=settings();source.tables.stops.rows[2].stop_code='Middle';
 config.mappings.Middle={target:'Alpha',approved:false};
 config.sheets[1].rows.push(row('Middle','Beta'));
 let result=tools.analyze(source,config),review=tools.intermediateReview(result);
 assert.deepEqual(review.nodes,['Middle']);assert.equal(review.omittedRecords.length,1);
 assert.equal(tools.deadheadIssues(result).length,0);
 assert.throws(()=>tools.exportTxt(result,config));
 assert(tools.exportTxt(result,config,JSON.stringify(review)).includes('linkdt;'));
 assert(!tools.exportTxt(result,config,JSON.stringify(review)).includes(';Middle;'));
 source.tables.times.rows.push({trip_id:'extra',stop_id:'003',stop_sequence:'0',timepoint:'1'});
 result=tools.analyze(source,config);assert.equal(tools.intermediateReview(result).nodes.length,0);
 assert(tools.deadheadIssues(result).some(i=>i.code.startsWith('MAPPING_')));
 assert.throws(()=>tools.exportTxt(result,config,JSON.stringify(review)));
 console.log('PASS intermediate-only confirmation gate, explicit omitted rows, and endpoint protection');
}
{
 const source=fixture(),config=settings();
 source.tables.stops.rows=Array.from({length:10},(_,i)=>({stop_id:String(i),stop_code:'Alpha',stop_name:'Network',stop_lat:String(38.65+i*.001),stop_lon:String(-77.29+i*.001)}));
 source.tables.stops.rows.push({stop_id:'2094',stop_code:'Beta',stop_lat:'38.656395',stop_lon:'-0.772903'},{stop_id:'938',stop_code:'Alpha',stop_lat:'3.862994',stop_lon:'-77.348676'});
 const before=copy(source),result=tools.analyze(source,config);
 assert(result.coordinateChecks.find(x=>x.stopId==='2094').candidates.some(x=>Math.abs(x.value+77.2903)<1e-8));
 assert(result.coordinateChecks.find(x=>x.stopId==='938').candidates.some(x=>Math.abs(x.value-38.62994)<1e-8));
 assert.equal(result.coordinateChecks.length,2);assert.deepEqual(source,before);
 const small=fixture();small.tables.stops.rows[0].stop_lon='-0.75';assert.equal(tools.analyze(small,config).coordinateChecks.length,0);
 console.log('PASS network-relative decimal shifts in valid ranges, unchanged source, small network abstention');
}
{
 const source=fixture(),config=settings();source.tables.stops.rows[2].stop_code='Middle';
 config.endpointDeadheadsOnly=true;config.garages=['Depot'];config.mappings.Depot={target:'DEPOT',approved:true};
 config.sheets[0].rows.push(row('Depot','Alpha'),row('Beta','Depot'),row('Depot','Depot'),row('Depot','Middle'));
 config.sheets[1].rows.push(row('Middle','Beta'),row('Unknown','Beta'));
 const result=tools.analyze(source,config);
 assert.equal(result.matrixScope.includedRows,4);assert.equal(result.matrixScope.excludedRows.length,4);
 assert.equal(tools.deadheadIssues(result).length,0);
 const output=tools.exportTxt(result,config);assert.equal(output.split('\r\n').filter(l=>l.startsWith('linkdt;')).length,4);
 assert(!output.includes(';Middle;'));assert(!output.includes(';DEPOT;DEPOT;'));
 assert(output.includes(';DEPOT;Alpha;'));assert(output.includes(';Beta;DEPOT;'));
 assert.equal(tools.config(JSON.parse(JSON.stringify(config))).endpointDeadheadsOnly,true);
 source.tables.times.rows=[];assert.throws(()=>tools.exportTxt(tools.analyze(source,config),config));
 console.log('PASS endpoint filter: endpoint pairs, both garage directions, excluded intermediate/unknown/garage pairs, persistence and empty GTFS guard');
}

{
 const cfg=settings();cfg.garages=['Depot'];cfg.sheets[0].rows.push(row('Depot','Alpha'));
 cfg.garageSuggestions={Depot:'OLD'};
 assert.equal(tools.config(cfg).garageSuggestions,undefined);
 const source=fixture();assert.equal(tools.analyze(source,cfg).mappings.find(m=>m.node==='Depot').target,'');
 source.existing=[{id:'GAR1',description:'Depot terminal',stopIds:[]}];
 let m=tools.analyze(source,cfg).mappings.find(m=>m.node==='Depot');assert.equal(m.target,'GAR1');assert(!m.approved);
 source.existing.push({id:'GAR2',description:'Depot terminal',stopIds:[]});
 assert.equal(tools.analyze(source,cfg).mappings.find(m=>m.node==='Depot').target,'');
 cfg.mappings.Depot={target:'MANUAL',approved:true};const saved=tools.config(JSON.parse(JSON.stringify(cfg)));
 assert.equal(tools.analyze(source,saved).mappings.find(m=>m.node==='Depot').target,'MANUAL');
 assert.deepEqual(tools.defaults().mappings,{});
 console.log('PASS project-only garage codes, legacy suggestions discarded, imported matches require confirmation, ambiguity and persistence');
}
{
 const config=settings();config.sheets[1].rows=[headers,row('Beta','Alpha','00:00','36:00',10)];
 let result=tools.analyze(fixture(),config),relation=result.relations.find(r=>r.from==='Beta');
 assert(relation.autoAcceptedExtended);assert(relation.approved);assert.equal(relation.errors.length,0);assert(relation.resolutionNote.includes('Automatically accepted'));
 assert(tools.exportTxt(result,config).includes('linkdt;'));
 config.sheets[1].rows.push(row('Beta','Alpha','05:00','07:00',20));
 result=tools.analyze(fixture(),config);relation=result.relations.find(r=>r.from==='Beta');
 assert(!relation.autoAcceptedExtended);assert(relation.errors.includes('REVIEW_REQUIRED'));
 console.log('PASS automatic extended-hours-only approval; conflicting durations still require review');
}
{
 const source=fixture(),config=settings();const original=copy(source.tables.stops.rows);
 config.coordinateOverrides=[{stopId:'001',field:'stop_lat',before:'45',after:'45.1'}];
 assert.equal(tools.correctedStops(original,config)[0].stop_lat,'45.1');assert.equal(original[0].stop_lat,'45');
 const revised=copy(original);revised[0].stop_lat='46';assert.equal(tools.correctedStops(revised,config)[0].stop_lat,'46');
 config.coordinateOverrides=[];assert.deepEqual(tools.correctedStops(original,config),original);
 console.log('PASS coordinate correction, source preservation, stale override ignored and undo');
}
{
 const source=fixture(),config=settings();source.tables.stops.rows[0].stop_lat='338.123456';source.tables.stops.rows[1].stop_lat='338.234567';
 const model=tools.analyze(source,config),groups=tools.coordinateHypotheses(source,config,model),g=groups.find(g=>g.field==='stop_lat');
 assert.equal(g.items.length,2);assert(g.options.some(o=>o.id==='scale:-1'));assert(g.options.some(o=>o.id==='scale:-2'));
 const removal=g.options.find(o=>o.id==='duplicate-leading-digit');assert.equal(removal.changes[0].after,'38.123456');
 assert(!g.items.some(i=>i.stopId==='003'));assert.equal(source.tables.stops.rows[0].stop_lat,'338.123456');
 config.coordinateOverrides=removal.changes.map(x=>({stopId:x.stopId,field:x.field,before:x.before,after:x.after}));
 assert.equal(tools.correctedStops(source.tables.stops.rows,config)[0].stop_lat,'38.123456');
 assert.equal(tools.coordinateHypotheses(source,config,tools.analyze(source,config)).length,0);
 console.log('PASS coordinate hypotheses: multiple decimal shifts, explicit duplicate-digit rule, similar flagged rows only and applied overrides');
}
{
 for(const code of ['OMNI Lot','GAR_1','GAR-1']){assert(tools.validCode(code));const cfg=settings();cfg.mappings.Alpha={target:code,approved:true};const result=tools.analyze(fixture(),cfg);assert(!result.issues.some(i=>i.code==='INVALID_PLACE_CODE'));assert(tools.exportTxt(result,cfg).includes(';'+code+';'));}
 for(const code of ['','   ','TOO LONG CODE','A;B','A\nB'])assert(!tools.validCode(code));
 console.log('PASS HASTUS space/underscore/hyphen codes, native export and invalid-code guards');
}
