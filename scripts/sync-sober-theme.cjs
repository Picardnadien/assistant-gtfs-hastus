// Keep generated offline documents self-contained; no runtime CSS fetch required.
const fs=require('node:fs');
const css=fs.readFileSync('sober-theme.css','utf8').replace(/\/\*[\s\S]*?\*\//g,'').replace(/\s+/g,' ').trim();
if(/["'`\\]/.test(css))throw Error('Embedded stylesheet must not contain JS string delimiters or escapes');
const marker='/*studio-v16-start*/'+css+'/*studio-v16-end*/';
for(const file of ['app.js','hastus-corrections.js','network-explorer-bridge.js','report-existing.js','report-network-document.js','report-timetable-export.js','working-timetable.js']){
  let source=fs.readFileSync(file,'utf8').replace(/\/\*studio-v16-start\*\/[\s\S]*?\/\*studio-v16-end\*\//g,'');
  source=source.replaceAll('</style>',marker+'</style>');fs.writeFileSync(file,source);
}
