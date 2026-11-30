export const ACCESS_SOURCES=['facebook','eight','other','unknown'];
export const ACCESS_SOURCE_LABELS={facebook:'Facebook',eight:'Eight',other:'その他サイト',unknown:'直接・不明'};
// Return a category only. Never send or persist the full referrer URL.
export function classifyAccessSource(utmSource,referrer,ownOrigin,pathname='/'){
  if(pathname.replace(/\/$/,'')==='/eight')return 'eight';
  const tag=String(utmSource??'').toLowerCase();
  if(['facebook','fb'].includes(tag))return 'facebook';
  if(tag==='eight')return 'eight';
  if(!referrer)return 'unknown';
  try{
    const url=new URL(referrer);if(!['http:','https:'].includes(url.protocol)||url.origin===ownOrigin)return 'unknown';
    const host=url.hostname.toLowerCase(),isDomain=domain=>host===domain||host.endsWith('.'+domain);
    if(isDomain('facebook.com')||isDomain('fb.com')||isDomain('fb.watch'))return 'facebook';
    if(isDomain('8card.net'))return 'eight';
    return 'other';
  }catch{return 'unknown';}
}
