import {resultCount} from './result-format.mjs?v=20261110-rounded-results';
import {planName,dailyVolumes} from './calculator.mjs?v=20261109-documents';
// A self-contained, A4 PDF export. Canvas preserves Japanese glyphs on every viewer.
const enc = new TextEncoder();
const yen = n => new Intl.NumberFormat('ja-JP', {style:'currency',currency:'JPY',maximumFractionDigits:0}).format(Object.is(n,-0)?0:n);
const count = n => new Intl.NumberFormat('ja-JP',{maximumFractionDigits:2}).format(n);
const pct = n => `${new Intl.NumberFormat('ja-JP',{maximumFractionDigits:2}).format(n)}％`;
const font = '"Noto Sans JP","Yu Gothic",Meiryo,sans-serif';
const ink='#1c3c4b',muted='#687e89',teal='#278c89',line='#e1e9e9';

export function jpegToPdf(jpeg,width,height){
  const chunks=[],offsets=[0];let length=0;
  const add=data=>{const bytes=typeof data==='string'?enc.encode(data):data;chunks.push(bytes);length+=bytes.length;};
  const object=(id,data)=>{offsets[id]=length;add(`${id} 0 obj\n`);add(data);add('\nendobj\n');};
  add('%PDF-1.4\n%MEGURU\n');
  object(1,'<< /Type /Catalog /Pages 2 0 R >>');
  object(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
  object(3,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>');
  offsets[4]=length;add(`4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`);add(jpeg);add('\nendstream\nendobj\n');
  const stream='q\n595.28 0 0 841.89 0 0 cm\n/Im0 Do\nQ\n';
  object(5,`<< /Length ${enc.encode(stream).length} >>\nstream\n${stream}endstream`);
  const xref=length;add('xref\n0 6\n0000000000 65535 f \n');
  for(let i=1;i<=5;i++)add(`${String(offsets[i]).padStart(10,'0')} 00000 n \n`);
  add(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);
  return new Blob(chunks,{type:'application/pdf'});
}

export async function createEstimatePage({values:v,result:r,period,facilityName},date=new Date()){
  if(document.fonts)await document.fonts.ready;
  const canvas=document.createElement('canvas');canvas.width=1985;canvas.height=2808;
  const c=canvas.getContext('2d');if(!c)throw new Error('canvas_unavailable');
  c.scale(2.5,2.5);c.fillStyle='#fff';c.fillRect(0,0,794,1123);
  const text=(value,x,y,size=12,color=ink,weight=400,align='left')=>{c.font=`${weight} ${size}px ${font}`;c.fillStyle=color;c.textAlign=align;c.fillText(String(value),x,y);};
  const box=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h);};
  const rule=y=>{box(44,y,706,1,line);};
  const wrap=(value,x,y,maxWidth,size=13,maxLines=2)=>{
    c.font=`500 ${size}px ${font}`;let row='',rows=[];
    for(const ch of String(value)){if(c.measureText(row+ch).width>maxWidth&&row){rows.push(row);row=ch;}else row+=ch;}
    if(row)rows.push(row);rows.slice(0,maxLines).forEach((t,i)=>text(t,x,y+i*(size+5),size,ink,500));
  };
  const logo=new Image();logo.src=new URL('meguru-logo.png',import.meta.url).href;
  try{await logo.decode();c.drawImage(logo,44,28,85,47);}catch{text('めぐる',44,60,25,teal,700);}
  text('感謝の受付システム',146,51,11,muted);
  text('料金試算書',750,58,24,ink,700,'right');
  const stamp=new Intl.DateTimeFormat('ja-JP',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false}).format(date);
  text(`作成日時 ${stamp}（日本時間）`,750,84,10,muted,400,'right');
  rule(99);
  wrap(facilityName?.trim()||'施設名未入力',44,127,706,15,2);
  const annual=period==='year',unit=annual?'年間':'月間';
  box(44,165,706,154,'#153e52');
  text(`${planName(v)} ${pct(v.feeRate)}`,66,197,23,v.campaignApplied?'#c3efbd':'#fff',700);
  text(v.campaignApplied?'先着100施設・導入から1年間（試算上の選択。適用確定ではありません）':'システム利用料率（決済手数料込み）',66,216,10,'#d8e9e6');
  text('めぐる経由の受取見込額',66,239,12,'#fff',600);
  text(unit,728,239,13,'#a9dcca',500,'right');
  text(yen(r.net),66,281,34,'#fff',600);
  text('キャッシュレスの心付け額 − システム利用料（決済手数料込み）− 月額費用',66,306,10,'#d8e9e6');
  c.translate(0,30);
  text('試算結果',44,321,15,teal,700);
  const metrics=[['心付け合計額（現金＋キャッシュレス・控除前）',yen(r.gross)],['心付け全体の想定件数',`${resultCount(r.transactions)}件`],['現金の受取見込額（めぐるの手数料対象外）',yen(r.cashGross)],['キャッシュレスの心付け額（控除前）',yen(r.cashlessGross)],['システム利用料（決済手数料込み）',yen(r.fee)],['月額費用の合計',yen(r.fixed)],['想定宿泊組数',`${resultCount(r.groups)}組`],['初期費用控除後のめぐる受取額',yen(r.firstNet)]];
  metrics.forEach(([label,value],i)=>{const x=44+(i%2)*363,y=348+Math.floor(i/2)*49;text(label,x,y,10,muted);text(value,x,y+22,19,ink,600);});
  box(44,541,706,65,'#eef7f3');
  text('現金＋キャッシュレスの総受取見込額',60,565,13,ink,600);text(yen(r.totalNet),734,570,24,teal,700,'right');
  text('初期費用控除後（初回のみ）',60,591,10,muted);text(yen(r.firstTotalNet),734,591,12,ink,500,'right');
  text('入力条件・計算前提',44,640,15,teal,700);
  const cashlessRate=v.separateSettings?v.cashlessTipRate:v.tipRate;
  const cashlessAverage=v.separateSettings?v.cashlessAverageTip:v.averageTip;
  const inputs=[['客室数',`${count(v.rooms)}室`],['客室稼働率',pct(v.occupancy)],[v.groupMode?'個人客のDOR':'DOR（1室あたり人数）',`${count(v.dor)}人`],['月あたり営業日数',`${count(v.days)}日`],['平均泊数',`${count(v.stay)}泊`],[v.groupMode?'個人客の利用単位':'1組あたり利用客室数',v.groupMode?'1室＝1組':`${count(v.roomsPerGroup)}室`],['宿泊組数の配分（現金）',pct(v.cashRate)],['宿泊組数の配分（キャッシュレス）',pct(v.cashlessRate)],[v.groupMode?'個人客・現金の発生率':'現金の心付け発生率',pct(v.tipRate)],[v.groupMode?'個人客・キャッシュレス発生率':'キャッシュレスの心付け発生率',pct(cashlessRate)],[v.groupMode?'個人客・現金の平均額':'現金の1組あたり平均額',yen(v.averageTip)],[v.groupMode?'個人客・キャッシュレス平均額':'キャッシュレスの1組あたり平均額',yen(cashlessAverage)],['システム利用料率',pct(v.feeRate)],['現金・キャッシュレスの条件',v.separateSettings?'別設定':'共通'],['初期費用',yen(v.initialFee)],['月額費用',yen(v.monthlyFee)]];
  if(v.groupMode){const d=dailyVolumes(v);inputs.push(['団体の利用客室比率',pct(v.groupRoomRate)],['団体1組あたり使用客室数',`${count(v.groupRooms)}室`],['団体のDOR',`${count(v.groupDor)}人`],[v.separateSettings?'団体・現金の発生率':'団体の心付け発生率',pct(v.groupTipRate)],[v.separateSettings?'団体・現金の平均額':'団体1組あたり心付け額',yen(v.groupAverageTip)],['1日平均の個人客',`${count(d.individualGroups)}組（${count(d.individualOccupied)}室）`],['1日平均の団体',`${count(d.groupGroups)}組（${count(d.groupOccupied)}室）`]);if(v.separateSettings)inputs.push(['団体・キャッシュレス発生率',pct(v.groupCashlessTipRate)],['団体・キャッシュレス平均額',yen(v.groupCashlessAverageTip)]);}
  inputs.forEach(([label,value],i)=>{const x=44+(i%2)*363,y=668+Math.floor(i/2)*(v.groupMode?(v.separateSettings?19:21):28);box(x,y+10,343,1,line);text(label,x,y,10,muted);text(value,x+343,y,12,ink,500,'right');});
  c.translate(0,-14);
  text('計算のしくみ',44,937,12,teal,700);
  text(v.groupMode?'個人客：個人分の稼働客室数 ÷ 平均泊数。団体：団体分の稼働客室数 ÷ 平均使用室数 ÷ 平均泊数。':'宿泊組数 ＝ 客室数 × 稼働率 × 営業日数 ÷ 平均泊数 ÷ 1組あたり利用客室数',44,959,10);
  text(v.groupMode?'両区分を同じ現金・キャッシュレス比率で配分。団体は独自の発生率・平均額で計算し、個人客と合算。':'宿泊組数を現金・キャッシュレスに配分し、各方法の発生率・平均額を掛けて合算します。',44,979,10);
  text('比率は組数の配分です。心付け件数・金額の比率ではありません。',44,1016,9,muted);
  text('DORは延べ宿泊人数の目安に使用。めぐるの手数料はキャッシュレス分にのみ適用します。',44,999,10);
  text(annual?'年間は月間条件×12。金額は円単位、組数・件数は整数表示。返金・税・決済ごとの端数調整は含みません。':'金額は円単位、組数・件数は整数表示。返金・税・決済ごとの端数調整は含みません。',44,1032,9,muted);
  text('現金から移行する場合もあり、キャッシュレス分すべてが純増とは限りません。受取額・増収額を保証しません。',44,1048,9,muted);
  rule(1065);text('感謝の受付システム「めぐる」',44,1090,10,muted);text('株式会社AccelHack',750,1090,10,muted,400,'right');
  return canvas;
}

export async function createEstimatePdf(snapshot,date=new Date()){
  const canvas=await createEstimatePage(snapshot,date);
  const jpeg=await new Promise((resolve,reject)=>canvas.toBlob(b=>b?b.arrayBuffer().then(b=>resolve(new Uint8Array(b)),reject):reject(new Error('image_export_failed')),'image/jpeg',.96));
  return jpegToPdf(jpeg,canvas.width,canvas.height);
}
