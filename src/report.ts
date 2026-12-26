import {mkdir,writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import type {Result} from './types.js';
function escapeHtml(value:string):string{return value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');}
export async function writeReports(dir:string,r:Result){
  await mkdir(dir,{recursive:true});
  const stamp=new Date().toISOString().replace(/[:.]/g,'-');
  const base=join(dir,stamp);
  await writeFile(base+'-summary.json',JSON.stringify(r,null,2));
  const cards=[['Requests',r.total],['Success',r.successful],['Failed',r.failed],['RPS',r.rps.toFixed(2)],['P95',r.p95Ms.toFixed(1)+' ms'],['P99',r.p99Ms.toFixed(1)+' ms']];
  const html='<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width"><title>PulseForge report</title><style>body{font:16px system-ui;max-width:950px;margin:40px auto;padding:0 20px;background:#10131a;color:#eef}h1{color:#8cf0c8}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px}.card{background:#202938;padding:18px;border-radius:12px}.big{font-size:1.6rem;font-weight:bold}</style><h1>PulseForge</h1><p>'+escapeHtml(r.name)+' · '+escapeHtml(r.target)+'</p><div class=grid>'+cards.map(x=>'<div class=card>'+x[0]+'<div class=big>'+x[1]+'</div></div>').join('')+'</div><h2>HTTP status codes</h2><pre>'+JSON.stringify(r.statusCodes,null,2)+'</pre><h2>Thresholds</h2><pre>'+JSON.stringify(r.thresholdFailures,null,2)+'</pre>';
  await writeFile(base+'-report.html',html);
  return {json:base+'-summary.json',html:base+'-report.html'};
}
