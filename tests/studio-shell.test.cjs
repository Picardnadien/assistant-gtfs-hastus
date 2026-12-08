const assert=require('node:assert/strict'),fs=require('node:fs');
const {studioProject}=require('../studio-shell.js');
assert.deepEqual(studioProject(),{name:'',network:'',booking:'',effectiveFrom:'',effectiveTo:''});
assert.deepEqual(studioProject(null),studioProject());
assert.equal(studioProject({name:'Example Network',booking:'January 2027',unknown:'discard'}).name,'Example Network');
assert.equal(studioProject({name:'x'.repeat(300)}).name.length,200);
assert.equal(studioProject({network:{invalid:true}}).network,'');
const project=studioProject({name:'Example Network',booking:'January 2027',effectiveFrom:'2027-01-01'});
assert.deepEqual(studioProject(JSON.parse(JSON.stringify(project))),project);
const app=fs.readFileSync('app.js','utf8');
assert.ok(app.includes('studioProject:state.studioProject||null'));
assert.ok(app.includes('state.studioProject=snapshot.studioProject||null'));
console.log('PASS studio project metadata, optional snapshot compatibility and normalization');

const {studioAgencyName}=require('../studio-shell.js');
assert.equal(studioAgencyName({}),'');
assert.equal(studioAgencyName({agency:{rows:[{agency_name:' Network A '},{agency_name:'Network A'},{agency_name:'Network B'}]}}),'Network A + Network B');
