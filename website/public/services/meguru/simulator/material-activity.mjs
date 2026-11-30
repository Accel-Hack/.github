import { recordSessionId } from './records.mjs?v=20261110-material-activity';
import {classifyAccessSource} from './access-source.mjs?v=20261110-eight-entry';
const source=classifyAccessSource(new URLSearchParams(location.search).get('utm_source'),document.referrer,location.origin,location.pathname);
const viewers={'/services/meguru/simulator/materials/meguru-campaign.html':'campaign_viewed','/services/meguru/simulator/materials/meguru-brochure.html':'brochure_viewed','/services/meguru/simulator/materials/meguru-sales-guide.html':'sales_guide_viewed','/services/meguru/simulator/materials/meguru-service-guide.html':'service_guide_viewed'};
const viewerEvent=path=>viewers[path.endsWith('.html')?path:path+'.html'];
const pending=new Map();
const conflicts=new Map();
let sending=false,retry;
async function flush(){
  if(sending||!pending.size)return;
  sending=true;
  try{
    for(const [event,id] of pending){
      const result=await fetch('https://meguru-hospitality-estimator.accelhack-7433.chatgpt.site/api/material-activity',{method:'POST',credentials:'same-origin',keepalive:true,headers:{'Content-Type':'application/json'},body:JSON.stringify({id,event,source})});
      if(result.status===409){const attempts=(conflicts.get(event)||0)+1;conflicts.set(event,attempts);if(attempts>2){pending.delete(event);continue;}clearTimeout(retry);retry=setTimeout(flush,700);break;}
      if(!result.ok)throw new Error('activity_not_saved');
      const saved=await result.json();recordSessionId(id,saved.revision);
      pending.delete(event);
    }
  }catch{clearTimeout(retry);retry=setTimeout(flush,15000);}finally{sending=false;}
}
function record(event,id=recordSessionId()){pending.set(event,id);void flush();}
export function recordResultActivity(event){if(['estimate_print_started','estimate_pdf_generated'].includes(event))record(event);}
const viewEvent=viewerEvent(location.pathname);
if(viewEvent){
  const inherited=new URLSearchParams(location.hash.slice(1)).get('visit');
  record(viewEvent,recordSessionId(inherited));
}else if(['/services/meguru/simulator','/services/meguru/simulator/','/services/meguru/simulator.html'].includes(location.pathname))record('access');
document.addEventListener('click',event=>{
  const link=event.target.closest?.('a[href]');
  if(!link)return;
  const url=new URL(link.href,location.href);
  if(url.href==='https://www.accelhack.com/services/meguru'){record('product_site_clicked');return;}
  if(url.origin!==location.origin)return;
  if(viewerEvent(url.pathname)){url.hash=new URLSearchParams({visit:recordSessionId()}).toString();link.href=url.href;}
  if(url.pathname==='/services/meguru/simulator/downloads/meguru-brochure.pdf')record('brochure_downloaded');
  if(url.pathname==='/services/meguru/simulator/downloads/meguru-service-guide.pdf')record('service_guide_downloaded');
});
window.addEventListener('online',flush);
window.addEventListener('pagehide',flush);
