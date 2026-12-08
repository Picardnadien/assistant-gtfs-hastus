// Deliberately package only application resources, never the repository root.
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process');
const ARCHIVES=['16.0','14.4.1','14.3','14.2','14.1','14.0','13.12','13.02','12.0','11.0','10.0'];
// Preserve the final published fixes, which followed the original release tags.
const ARCHIVE_REFS={'16.0':'ca733739e1ba22dee2fe29eab094cdb1a8533187','14.4.1':'15cd68c036f43806011e1c3785774bbeae315dba','14.3':'5fcec5aa0550693da0e8fab57cc003bc5a0220f3','14.2':'c4047531f5cde0f8637a8fc863b94ee2ec5c5a6e','14.1':'969ea6994606a2e3d6db2e6d3d2072714b335f40','14.0':'74e2f13f3807c32cdfe6ed483456209e5eae439b','13.12':'9690e9e28ff8b88f2599914780bb8be9f90e1cb6'};
function buildPages(root,destination){
  const version=fs.readFileSync(path.join(root,'VERSION'),'utf8').trim();
  if(!/^\d+\.\d+(?:\.\d+)?$/.test(version))throw new Error('Invalid VERSION');
  const files=[];
  const write=(file,content)=>{const target=path.join(destination,file);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,content);files.push(file);};
  function bundle(release,read,prefix='',entry='index.html'){
  let html=read('index.html').toString('utf8');
  if(!html.includes(`name="application-version" content="${release}"`))throw new Error('Version and HTML must agree: '+release);
  const resources=[...html.matchAll(/<(?:script|link)\b[^>]*(?:src|href)="([^"]+)"/g)].map(match=>match[1].split('?')[0]);
  for(const file of resources)if(!/^[a-z][a-z0-9-]*\.(?:js|css)$/.test(file))throw new Error('Unexpected public resource: '+file);
  for(const file of new Set([...resources,...(html.includes('assets/GTFS_Tool_Stops.id')?['assets/GTFS_Tool_Stops.id']:[]),'assets/csched-logo.svg','assets/scheduling units.oir'])){
    let content=read(file);
    if(prefix&&file==='app.js'){
      content=content.toString('utf8');
      if(!content.includes('WORKSPACE_DB="hastus-gtfs-workspaces"'))throw new Error('Unknown archive storage namespace');
      content=content.replace('WORKSPACE_DB="hastus-gtfs-workspaces"',`WORKSPACE_DB="hastus-gtfs-workspaces-archive-v${release}"`);
    }
    write(prefix+file,content);
  }
  html=html.replace(/<body([^>]*)>/,`<body$1><nav style="padding:8px 16px;font:14px system-ui;background:#edf2e8;color:#24372b"><a style="color:inherit" href="${prefix?'../../':''}index.html">← Versions</a> · v${release}${prefix?' · Archive — utiliser une copie des sauvegardes / use a copy of your workspaces':''}</nav>`);
  write(prefix+entry,html);write(prefix+'VERSION',release+'\n');
  }
  bundle(version,file=>fs.readFileSync(path.join(root,file)),'','app.html');
  for(const file of ['network-explorer.html','network-explorer.css','network-explorer.js','network-explorer-data.js'])write(file,fs.readFileSync(path.join(root,file)));
  write('assets/GTFS_Tool_Stops.id',fs.readFileSync(path.join(root,'assets/GTFS_Tool_Stops.id')));
  for(const release of ARCHIVES)bundle(release,file=>cp.execFileSync('git',['show',`${ARCHIVE_REFS[release]||'v'+release}:${file}`],{cwd:root,maxBuffer:30*1024*1024}),`versions/v${release}/`);
  write('index.html',fs.readFileSync(path.join(root,'version-menu.html'),'utf8').replaceAll('__CURRENT_VERSION__',version));
  for(const file of ['portal.html','portal.css','portal-config.js','portal.js'])write(file,fs.readFileSync(path.join(root,file)));
  const {buildDemo}=require('./build-review-demo.cjs');
  for(const [file,html] of Object.entries(buildDemo(root)))write(file,html);
  write('assets/fonts/DM-Sans-OFL.txt',fs.readFileSync(path.join(root,'assets/fonts/DM-Sans-OFL.txt')));
  write('.nojekyll','');
  return {version,files,archives:ARCHIVES};
}
if(require.main===module){
  const root=path.resolve(__dirname,'..'),result=buildPages(root,path.join(root,'_site'));
  console.log(`GitHub Pages: v${result.version}, ${result.files.length} public files.`);
}
module.exports={buildPages};
