/* Times small read-only calls to the live API from this computer and prints p50, p95 and the slowest.
   It includes the network. For the server's own p95 over all real calls, see docs/MONITORING.md.
   Run: npm run check:latency -- [calls=40] [limit in ms=1500] [site]   Exit code 1 when p95 is over the limit. */
import {pathToFileURL} from 'node:url';

/** The value that this share of the calls is at or below (nearest rank). */
export const percentile=(times,share)=>[...times].sort((a,b)=>a-b)[Math.max(0,Math.ceil(times.length*share)-1)];

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const [calls='40',limit='1500',site='https://congregationassistant.com']=process.argv.slice(2);
 const text=async url=>(await fetch(url,{signal:AbortSignal.timeout(30000)})).text(),page=await text(site+'/app/');
 const server=page.match(/https:\/\/[a-z0-9]+\.supabase\.co/)?.[0];let key;
 // The public client key comes from the published app, so none is stored here.
 for(const [,file] of page.matchAll(/src="([^"]*assets\/[^"]+\.js)"/g))key||=(await text(new URL(file,site+'/app/'))).match(/sb_publishable_[\w-]+|eyJ[\w-]{20,}\.[\w-]{20,}\.[\w-]{20,}/)?.[0];
 if(!server||!key)throw Error('The published app does not name its server');
 const times=[],statuses={};
 for(let i=0;i<Number(calls);i++){
  const started=performance.now(),response=await fetch(server+'/rest/v1/congregations?select=id&limit=1',{headers:{apikey:key},signal:AbortSignal.timeout(30000)});
  await response.arrayBuffer();times.push(performance.now()-started);statuses[response.status]=(statuses[response.status]||0)+1;
 }
 const p95=percentile(times,0.95),ms=value=>Math.round(value)+' ms',failed=Object.keys(statuses).some(status=>Number(status)>=500);
 console.log(`${calls} calls: p50 ${ms(percentile(times,0.5))}, p95 ${ms(p95)}, slowest ${ms(Math.max(...times))}, answers ${JSON.stringify(statuses)}`);
 if(p95>Number(limit)||failed){console.error(failed?'The server returned errors':`p95 is over the limit of ${limit} ms`);process.exitCode=1;}
}
