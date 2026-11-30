import {resultCount} from './result-format.mjs?v=20261110-rounded-results';
import {roundInput,inputDisplay,boundCount} from './numbers.mjs?v=20261109-documents';
import { recordEstimate, flushEstimateRecord } from './records.mjs?v=20261110-material-activity';
import {DEFAULTS,RULES,validate,calculate,planName,dailyVolumes,rateFromDaily,groupRoomRateFromDaily} from './calculator.mjs?v=20261109-documents';
import {createEstimatePdf,createEstimatePage} from './pdf.mjs?v=20261110-rounded-results';
const $=id=>document.getElementById(id);
const autoNumbers=new Map();
function setAutoNumber(id,value){const display=inputDisplay(value);$(id).value=display;autoNumbers.set(id,{display,value});}
function readNumber(id){const raw=$(id).value;const cached=autoNumbers.get(id);if(cached&&raw===cached.display)return cached.value;return raw.trim()===''?NaN:Number(raw);}

const printReport=document.createElement('section');
printReport.id='print-report';printReport.setAttribute('aria-hidden','true');document.body.append(printReport);
let printReportPromise=null,printGeneration=0;
const fields=Object.keys(RULES).filter(key=>!['feeRate','initialFee','monthlyFee'].includes(key));
const yen=new Intl.NumberFormat('ja-JP',{style:'currency',currency:'JPY',maximumFractionDigits:0});
const decimal=new Intl.NumberFormat('ja-JP',{maximumFractionDigits:2});
const plain=new Intl.NumberFormat('ja-JP',{maximumFractionDigits:20});
let period='month', lastValid=null,toastTimeout;
let recordingActive=false;
let calculationTimer, calculationToken=0, hasCalculated=false;
function queueCurrentRecord(){if(recordingActive&&lastValid)recordEstimate(lastValid.values,period,$('facilityName').value);}
const presets={ryokan:{...DEFAULTS,rooms:70,occupancy:70,dor:2.5},small:{...DEFAULTS,rooms:25,occupancy:80,dor:2.4,tipRate:15},hotel:{...DEFAULTS,rooms:100,occupancy:75,dor:1.5,tipRate:5}};
function dailyRate(value,base){return rateFromDaily(boundCount(value,base).value,base);}
function values(useDaily=true){const p={...Object.fromEntries(fields.map(k=>[k,readNumber(k)])),groupMode:$('groupMode').checked,separateSettings:$('separateSettings').checked,campaignApplied:$('campaignApplied').checked,feeRate:$('campaignApplied').checked?12:15,initialFee:0,monthlyFee:0};
 if(p.groupMode&&$('groupAllocationByCount').checked){const n=readNumber('groupCountDaily');p.groupRoomRate=Math.min(100,groupRoomRateFromDaily(n,p));}
 if(useDaily&&!$('inputByPercent').checked){const d=dailyVolumes(p);const read=readNumber;p.tipRate=dailyRate(read('tipDaily'),p.separateSettings?d.cash:d.individualGroups);if(p.separateSettings)p.cashlessTipRate=dailyRate(read('cashlessDaily'),d.cashless);if(p.groupMode){p.groupTipRate=dailyRate(read('groupDaily'),p.separateSettings?d.groupGroups*p.cashRate/100:d.groupGroups);if(p.separateSettings)p.groupCashlessTipRate=dailyRate(read('groupCashlessDaily'),d.groupGroups*p.cashlessRate/100);}}
 return p;}
function setText(id,text){$(id).textContent=text;}
function money(v){return yen.format(Object.is(v,-0)?0:v);}
function minusMoney(v){return v===0?money(0):'−'+money(v);}
function count(v){return decimal.format(v);}
function percent(v){return new Intl.NumberFormat('ja-JP',{maximumFractionDigits:2}).format(v)+'％';}
function message(key){if(['cashRate','cashlessRate'].includes(key))return '0〜100％で入力し、合計100％にしてください。';const [min,max,integer]=RULES[key];return `${plain.format(min)}〜${plain.format(max)}${integer?'の整数':''}で入力してください。`;}
function syncControls(v){
  for(const key of ['occupancy','tipRate','cashlessTipRate','cashlessRate','groupRoomRate']){
    const r=$(key+'Range');
    const max=Number(r.max);
    if(Number.isFinite(v[key]))r.value=Math.min(max,Math.max(0,v[key]));
    r.style.setProperty('--progress',`${Math.min(max,Math.max(0,Number.isFinite(v[key])?v[key]:0))/max*100}%`);
  }
  setText('ratio-summary',Number.isFinite(v.cashRate)&&Number.isFinite(v.cashlessRate)?`現金 ${percent(v.cashRate)} ／ キャッシュレス ${percent(v.cashlessRate)}（合計 ${percent(v.cashRate+v.cashlessRate)}）`:'現金・キャッシュレスの比率を入力してください');
  $('cashlessRateRange').setAttribute('aria-valuetext',`現金 ${percent(Number.isFinite(v.cashRate)?v.cashRate:0)}、キャッシュレス ${percent(Number.isFinite(v.cashlessRate)?v.cashlessRate:0)}`);
  for(const b of document.querySelectorAll('[data-amount]'))b.setAttribute('aria-pressed',String(Number(b.dataset.amount)===v[b.dataset.amountFor||'averageTip']));

}

function syncDailyInputs(){
 setText('input-method-status',$('inputByPercent').checked?'入力方法：割合（％）':'入力方法：1日あたりの組数 → 割合を自動計算');
 const v=values(),d=dailyVolumes(v);
 for(const [input,field,rate,base,active] of [
 ['tipDaily','tipDailyField','tipRate',v.separateSettings?d.cash:d.individualGroups,true],
 ['cashlessDaily','cashlessDailyField','cashlessTipRate',d.cashless,v.separateSettings],
 ['groupDaily','groupDailyField','groupTipRate',v.separateSettings?d.groupGroups*v.cashRate/100:d.groupGroups,v.groupMode],
 ['groupCashlessDaily','groupCashlessDailyField','groupCashlessTipRate',d.groupGroups*v.cashlessRate/100,v.groupMode&&v.separateSettings]]){
  const daily=!$('inputByPercent').checked;$(field).hidden=!daily;
  $(input).disabled=!active;$(input).max=Number.isFinite(base)?roundInput(base):0;
  $(rate).readOnly=daily&&active;$(rate).setAttribute('aria-readonly',String(daily&&active));
  document.querySelector(`label[for="${rate}"]`).textContent=(rate.startsWith('group')?'心付けを贈る団体の割合':'心付けを贈る組の割合')+(daily?'（自動計算）':'');
  if(['tipRate','cashlessTipRate'].includes(rate)){$(rate+'Range').disabled=daily||!active;$(rate+'Range').hidden=daily;}
  if(daily&&active){const n=readNumber(input);const exact=dailyRate(n,base);setAutoNumber(rate,exact);}
  else if(Number.isFinite(base)&&Number.isFinite(v[rate]))setAutoNumber(input,base*v[rate]/100);
  const raw=readNumber(input);const invalid=active&&daily&&(!Number.isFinite(raw)||!Number.isFinite(base)||raw<0);
  $(input).setAttribute('aria-invalid',String(invalid));
  setText(input+'-error',invalid?'0以上の組数を入力してください。宿泊条件も確認してください。':'');
  syncLimitNote(input,active&&daily?raw:NaN,base);
 }
}
function syncGroupAllocation(){
 const countMode=$('groupAllocationByCount').checked,enabled=$('groupMode').checked;
 $('groupCountDailyField').hidden=!countMode;$('groupCountDaily').disabled=!enabled;
 $('groupRoomRate').readOnly=countMode;$('groupRoomRateRange').disabled=countMode||!enabled;$('groupRoomRateRange').hidden=countMode;
 document.querySelector('label[for="groupRoomRate"]').textContent='団体・グループに使う客室の割合'+(countMode?'（自動計算）':'');
 const p=values(false),capacity=p.rooms*p.occupancy/100/p.groupRooms/p.stay;
 if(countMode){setAutoNumber('groupRoomRate',p.groupRoomRate);}
 else if(Number.isFinite(p.groupRoomRate)&&Number.isFinite(capacity))setAutoNumber('groupCountDaily',capacity*p.groupRoomRate/100);
 const n=readNumber('groupCountDaily');
 const invalid=enabled&&countMode&&(!Number.isFinite(n)||!Number.isFinite(capacity)||n<0);
 $('groupCountDaily').setAttribute('aria-invalid',String(invalid));
 setText('groupCountDaily-error',invalid?'0以上の団体組数を入力し、稼働客室数・平均使用客室数・平均泊数も確認してください。':'');
 $('groupCountDaily').max=Number.isFinite(capacity)?roundInput(capacity):0;
 syncLimitNote('groupCountDaily',enabled&&countMode?n:NaN,capacity);
}
function syncGroup(){
 const enabled=$('groupMode').checked;
 $('group-settings').hidden=!enabled;$('group-tip-settings').hidden=!enabled;$('group-cashless-tip-settings').hidden=!enabled;$('groupMode').setAttribute('aria-expanded',String(enabled));
 for(const key of ['groupRoomRate','groupRooms','groupDor','groupTipRate','groupAverageTip','groupRoomRateRange'])$(key).disabled=!enabled;
 for(const key of ['groupCashlessTipRate','groupCashlessAverageTip'])$(key).disabled=!enabled||!$('separateSettings').checked;
 const dorLabel=document.querySelector('label[for="dor"]');dorLabel.firstChild.textContent=enabled?'個人客の1室あたり宿泊人数 ':'1室あたりの宿泊人数 ';
 $('legacy-group-field').hidden=enabled;$('roomsPerGroup').disabled=enabled;
 $('daily-group-metric').hidden=!enabled;$('individual-scope').hidden=!enabled;$('group-scenario-note').hidden=!enabled;
}
function resetDailyFromRates(){
 const v=values(false),d=dailyVolumes(v);
 setAutoNumber('tipDaily',(v.separateSettings?d.cash:d.individualGroups)*v.tipRate/100);
 setAutoNumber('cashlessDaily',d.cashless*v.cashlessTipRate/100);
 setAutoNumber('groupDaily',(v.separateSettings?d.groupGroups*v.cashRate/100:d.groupGroups)*v.groupTipRate/100);setAutoNumber('groupCashlessDaily',d.groupGroups*v.cashlessRate/100*v.groupCashlessTipRate/100);
}

const dailyCountIds=['groupCountDaily','tipDaily','cashlessDaily','groupDaily','groupCashlessDaily'];
function syncLimitNote(id,value,limit){
 const note=$(id+'-limit-note');if(!note)return;
 if(boundCount(value,limit).adjusted){note.hidden=false;note.dataset.state='pending';note.textContent=`この宿泊条件の上限は約${count(limit)}組／日です。試算時に上限へ自動調整します。`;}
 else if(note.dataset.state==='pending'){note.hidden=true;note.textContent='';delete note.dataset.state;}
}
function setLimitAdjusted(id,limit){
 const note=$(id+'-limit-note');note.hidden=false;note.dataset.state='adjusted';note.textContent=`入力した組数が宿泊条件の上限を超えたため、約${count(limit)}組／日に調整しました。`;
 if(id==='groupCountDaily')note.textContent=`入力した団体組数が稼働客室数を超えるため、上限の約${count(limit)}組／日に調整しました。`;
}
function normalizeDailyLimits(onlyId){
 let changed=false;
 function apply(id,limit,active){if(!active||(onlyId&&onlyId!==id))return;const bounded=boundCount(readNumber(id),limit);if(bounded.adjusted){setAutoNumber(id,bounded.value);setLimitAdjusted(id,limit);changed=true;}}
 let p=values(false);apply('groupCountDaily',p.rooms*p.occupancy/100/p.groupRooms/p.stay,p.groupMode&&$('groupAllocationByCount').checked);
 p=values(false);const d=dailyVolumes(p),daily=!$('inputByPercent').checked;
 apply('tipDaily',p.separateSettings?d.cash:d.individualGroups,daily);
 apply('cashlessDaily',d.cashless,daily&&p.separateSettings);
 apply('groupDaily',p.separateSettings?d.groupGroups*p.cashRate/100:d.groupGroups,daily&&p.groupMode);
 apply('groupCashlessDaily',d.groupGroups*p.cashlessRate/100,daily&&p.groupMode&&p.separateSettings);
 return changed;
}
function setupLimitNotes(){for(const id of dailyCountIds){const note=document.createElement('p');note.id=id+'-limit-note';note.className='daily-limit-note';note.hidden=true;note.setAttribute('role','status');$(id).closest('.number-box').after(note);$(id).setAttribute('aria-describedby',`${$(id).getAttribute('aria-describedby')||''} ${note.id}`.trim());}}

function renderDaily(v){
 const d=dailyVolumes(v),fmt=n=>Number.isFinite(n)?count(n):'—';
 setText('daily-occupied',`約 ${fmt(d.occupied)} 室／日`);
 setText('daily-room-formula',`${fmt(v.rooms)}室 × 稼働率 ${fmt(v.occupancy)}％`);
 setText('daily-groups',`約 ${fmt(d.groups)} 組／日`);
 const cash=d.cash*v.tipRate/100,cl=d.cashless*(v.separateSettings?v.cashlessTipRate:v.tipRate)/100;
 const scope=v.groupMode?'個人客の':'';
 setText('cash-daily-summary',v.separateSettings?`${scope}現金の対象 約${fmt(d.cash)}組／日 → 心付けを贈る 約${fmt(cash)}組／日`:`${scope}宿泊 約${fmt(d.individualGroups)}組／日 → 心付けを贈る 合計約${fmt(cash+cl)}組／日`);
 setText('cashless-daily-summary',`${scope}キャッシュレスの対象 約${fmt(d.cashless)}組／日 → 心付けを贈る 約${fmt(cl)}組／日`);
 const groupCashTips=d.groupGroups*v.cashRate/100*v.groupTipRate/100,groupClTips=d.groupGroups*v.cashlessRate/100*(v.separateSettings?v.groupCashlessTipRate:v.groupTipRate)/100;
 const groupTips=v.groupMode?groupCashTips+groupClTips:0;
 setText('daily-total',`${scope}1日の内訳：現金 約${fmt(d.cash)}組のうち約${fmt(cash)}組 ／ キャッシュレス 約${fmt(d.cashless)}組のうち約${fmt(cl)}組が心付けを贈る想定です。`+(v.groupMode?` 団体は別に約${fmt(groupTips)}組／日。合計約${fmt(cash+cl+groupTips)}組／日です。`:''));
 for(const id of ['tipDaily','cashlessDaily'])document.querySelector(`label[for="${id}"]`).textContent=v.groupMode?'個人客が心付けを贈る組数（1日平均）':'心付けを贈る組数（1日平均）';
 setText('cashlessDaily-help',v.groupMode?'団体・グループを除く個人客のキャッシュレス分を入力します。団体は下の専用欄に入力してください。':'キャッシュレスで心付けを贈る組数を入力します。');
 setText('tipDaily-help',(v.groupMode?'団体・グループを除く個人客の設定です。団体の心付けは下の専用欄に入力してください。':'')+(v.separateSettings?'現金の対象組数に対する割合を逆算します。0.5組＝平均2日に1組。':'現金・キャッシュレス合計の組数を入力します。両方に同じ割合を適用します。0.5組＝平均2日に1組。'));
 setText('group-ratio-summary',`個人客 ${percent(100-v.groupRoomRate)} ／ 団体・グループ ${percent(v.groupRoomRate)}（利用客室数の比率）`);
 setText('group-individual-summary',`個人客：約${fmt(d.individualGroups)}組（使用 ${fmt(d.individualOccupied)}室）`);
 setText('group-room-summary',`団体・グループ：約${fmt(d.groupGroups)}組（使用 ${fmt(d.groupOccupied)}室）`);
 setText('group-people-summary',`1日の宿泊人数の目安：個人客 約${fmt(d.individualOccupied*v.dor)}人 ／ 団体 約${fmt(d.groupOccupied*v.groupDor)}人（各使用客室数 × DOR）`);
 setText('group-total-summary',`使用客室数の合計：${fmt(d.occupied)}室`);
 setText('group-formula-summary',`団体の組数：${fmt(d.groupOccupied)}室 ÷ ${fmt(v.groupRooms)}室／組 ÷ ${fmt(v.stay)}泊 ＝ 約${fmt(d.groupGroups)}組`);
 setText('group-tip-summary',`団体で心付けを贈る組数（1日平均）：約${fmt(v.separateSettings?groupCashTips:groupTips)}組／日`+(v.separateSettings?'（現金）':'（現金・キャッシュレス合計）'));
 setText('group-cashless-tip-summary',`団体で心付けを贈る組数（1日平均）：約${fmt(groupClTips)}組／日（キャッシュレス）`);


}

function renderScenarios(v){
  const tbody=$('scenarios');tbody.replaceChildren();
  for(const [label,scale,current] of [['控えめ',.5,false],['今回の想定',1,true],['高め',1.5,false]]){
    const cash=Math.min(100,v.tipRate*scale),cashless=Math.min(100,(v.separateSettings?v.cashlessTipRate:v.tipRate)*scale);
    const result=calculate({...v,tipRate:cash,cashlessTipRate:cashless,groupTipRate:v.groupMode?Math.min(100,v.groupTipRate*scale):v.groupTipRate,groupCashlessTipRate:v.groupMode?Math.min(100,v.groupCashlessTipRate*scale):v.groupCashlessTipRate},period),tr=document.createElement('tr');
    if(current)tr.className='current';
    for(const text of [label,percent(cash)+' / '+percent(cashless),money(result.gross),money(result.net)]){
      const td=document.createElement('td');td.textContent=text;tr.append(td);
    }
    tbody.append(tr);
  }
}
function renderChips(v,r){
  const chips=$('assumption-chips');chips.replaceChildren();
  const texts=[`1日平均の宿泊 ${count(dailyVolumes(v).groups)}組`,`1日平均の心付け：現金 ${count(r.cashTransactions/(v.days*r.multiplier))}組 / めぐる ${count(r.cashlessTransactions/(v.days*r.multiplier))}組`,`客室 ${plain.format(v.rooms)}室`,`稼働率 ${percent(v.occupancy)}`,`${v.groupMode?'個人客の':''}DOR ${plain.format(v.dor)}人`,`営業 ${v.days}日/月`,`平均 ${plain.format(v.stay)}泊`,`1組 ${plain.format(v.roomsPerGroup)}室`,`宿泊組数の配分：現金 ${percent(v.cashRate)} / めぐる ${percent(v.cashlessRate)}`,`${v.groupMode?'個人客・':''}現金 ${percent(v.tipRate)} / ${money(v.averageTip)}`,`${v.groupMode?'個人客・':''}めぐる ${percent(v.separateSettings?v.cashlessTipRate:v.tipRate)} / ${money(v.separateSettings?v.cashlessAverageTip:v.averageTip)}`,`システム利用料 ${percent(v.feeRate)}`];
  if(v.groupMode){const legacyIndex=texts.findIndex(t=>t.startsWith('1組 '));if(legacyIndex>=0)texts.splice(legacyIndex,1);texts.push(`個人・団体別：団体客室 ${percent(v.groupRoomRate)} / ${count(v.groupRooms)}室／組 / DOR ${count(v.groupDor)}人`,`団体の心付け（${v.separateSettings?'現金':'共通'}） ${percent(v.groupTipRate)} / ${money(v.groupAverageTip)}`);if(v.separateSettings)texts.push(`団体のキャッシュレス ${percent(v.groupCashlessTipRate)} / ${money(v.groupCashlessAverageTip)}`);}
  if(v.initialFee!==0)texts.push(`初期費用 ${money(v.initialFee)}`);
  if(v.monthlyFee!==0)texts.push(`月額費用 ${money(v.monthlyFee)}`);
  for(const t of texts){const chip=document.createElement('span');chip.textContent=t;chips.append(chip);}
  setText('groups',resultCount(r.groups)+'組');setText('people-nights',resultCount(r.peopleNights)+'人泊');
}
function invalidate(){
  lastValid=null;
  printGeneration++;printReportPromise=null;printReport.replaceChildren();document.body.classList.remove('print-report-ready');
  for(const id of ['net','transactions','gross','cash-gross','cashless-gross','cash-transactions','cashless-transactions','gross-detail','fee','fixed','net-detail','first-net','total-net','first-total-net','groups','people-nights','payout-ratio','fee-ratio'])setText(id,'—');
  $('assumption-chips').replaceChildren();$('scenarios').replaceChildren();
  $('net-bar').style.width='0%';$('fee-bar').style.width='0%';
  $('copy').disabled=true;$('print').disabled=true;$('pdf').disabled=true;
  $('pdf-link-row').hidden=true;
}
function setCalculating(active){
  $('results-panel').setAttribute('aria-busy',String(active));
  $('calculate').disabled=active;
  $('calculate').classList.toggle('is-calculating',active);
  $('estimate-placeholder').classList.toggle('is-calculating',active);
  setText('calculate-label',active?'試算中…':hasCalculated?'この条件で再試算する':'この条件で試算する');
}
function update(){
  $("results-panel").hidden=true;$("workspace").classList.remove("has-results");
  clearTimeout(calculationTimer);calculationToken++;setCalculating(false);
  $('result-status').classList.remove('is-success');
  syncPlan();
  syncGroup();
  syncGroupAllocation();
  syncDailyInputs();
  const v=values(),errors=validate(v);syncControls(v);renderDaily(v);
  for(const key of fields){const invalid=errors.includes(key);$(key).setAttribute('aria-invalid',String(invalid));setText(key+'-error',invalid?message(key):'');}
  $('initial-row').hidden=v.initialFee===0||!Number.isFinite(v.initialFee);
  $('initial-total-row').hidden=v.initialFee===0||!Number.isFinite(v.initialFee);
  invalidate();
  $('result-content').hidden=true;$('estimate-placeholder').hidden=false;
  setText('placeholder-title',hasCalculated?'条件が変更されました':'試算結果を表示します');
  setText('placeholder-description','条件を確認して「試算する」ボタンを押してください。');
  setText('result-status',errors.length?'入力内容を確認してください。修正後に試算できます。':'');
  syncQuickValues();
  saveState();
}
function renderResult(v){
  $("results-panel").hidden=false;$("workspace").classList.add("has-results");
  setText('result-status','');$('copy').disabled=false;$('print').disabled=false;$('pdf').disabled=false;
  const r=calculate(v,period);lastValid={values:v,result:r};
  setText('result-plan-name',planName(v));setText('result-plan-rate',percent(v.feeRate));
  $('result-plan').classList.toggle('is-campaign',v.campaignApplied);
  setText('result-plan-description',v.campaignApplied?'リリース記念早期申し込みキャンペーン／決済手数料込み':'システム利用料率・決済手数料込み');
  setText('net',new Intl.NumberFormat('ja-JP',{maximumFractionDigits:0}).format(r.net));
  setText('transactions',resultCount(r.transactions));setText('gross',new Intl.NumberFormat('ja-JP',{maximumFractionDigits:0}).format(r.gross));
  setText('cash-gross',money(r.cashGross));setText('cashless-gross',money(r.cashlessGross));setText('cash-transactions',resultCount(r.cashTransactions)+'件');setText('cashless-transactions',resultCount(r.cashlessTransactions)+'件');
  setText('gross-detail',money(r.cashlessGross));setText('fee',minusMoney(r.fee));setText('fixed',minusMoney(r.fixed));setText('net-detail',money(r.net));setText('first-net',money(r.firstNet));setText('total-net',money(r.totalNet));setText('first-total-net',money(r.firstTotalNet));
  setText('period-label',period==='month'?'1か月あたり':'1年あたり');setText('breakdown-period',period==='month'?'月間':'年間');
  setText('fee-detail-rate',percent(v.feeRate));setText('effective-fee',`システム利用料 ${percent(v.feeRate)}`);
  setText('no-fixed-fee',v.initialFee===0&&v.monthlyFee===0?'初期・月額費用 0円':`初期 ${money(v.initialFee)} / 月額 ${money(v.monthlyFee)}`);
  setText('fixed-detail-label',period==='year'?'月額×12':'');
  setText('payout-ratio',percent(100-v.feeRate));setText('fee-ratio',percent(v.feeRate));
  $('net-bar').style.width=r.cashlessGross>0?`${100-v.feeRate}%`:'0%';$('fee-bar').style.width=r.cashlessGross>0?`${v.feeRate}%`:'0%';
  $('group-result-card').hidden=!v.groupMode;
  if(v.groupMode){
    const breakdown=(groups,transactions)=>`${resultCount(groups)}組のうち心付け ${resultCount(transactions)}件（心付けを贈る組の割合 ${Number(groups>0?transactions/groups*100:0).toFixed(2)}％）`;
    setText('individual-result',breakdown(r.individualGroups,r.individualCashTransactions+r.individualCashlessTransactions));
    setText('group-result',breakdown(r.groupGroups,r.groupCashTransactions+r.groupCashlessTransactions));
  }
  renderChips(v,r);renderScenarios(v);preparePrintReport();
}
function runEstimate(){
  normalizeDailyLimits();
  update();
  const v=values(),errors=validate(v);
  if(errors.length){if(errors.some(k=>$(k)&&$('advanced').contains($(k))))$('advanced').open=true;const dailyField={tipRate:'tipDaily',cashlessTipRate:'cashlessDaily',groupTipRate:'groupDaily',groupCashlessTipRate:'groupCashlessDaily'}[errors[0]];$(errors[0]==='groupRoomRate'&&$('groupAllocationByCount').checked?'groupCountDaily':dailyField&&!$('inputByPercent').checked?dailyField:errors[0]).focus();return;}
  const token=calculationToken;
  setCalculating(true);
  setText('placeholder-title','試算しています…');
  setText('placeholder-description','心付けの見込額と受取額を計算しています。');
  setText('result-status','試算中です。');
  calculationTimer=setTimeout(()=>{
    if(token!==calculationToken)return;
    renderResult(v);hasCalculated=true;setCalculating(false);
    $('estimate-placeholder').hidden=true;$('result-content').hidden=false;
    $('result-content').classList.remove('result-reveal');
    void $('result-content').offsetWidth;
    $('result-content').classList.add('result-reveal');
    updateFacility();recordingActive=true;queueCurrentRecord();flushEstimateRecord();
    $('result-status').classList.add('is-success');setText('result-status','試算が完了しました。');
    $('result-title').focus({preventScroll:true});
    $('results-panel').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
  },matchMedia('(prefers-reduced-motion: reduce)').matches?100:750);
}
function updateFacility(){setText('result-facility',$('facilityName').value.trim());}
function loadValues(v){$('simpleEstimate').checked=false;$('groupAllocationByPercent').checked=true;$('groupAllocationByCount').checked=false;$("inputByPercent").checked=true;$("inputByDaily").checked=false;for(const k of fields)setAutoNumber(k,v[k]);$('separateSettings').checked=v.separateSettings===true;$('commonSettings').checked=!$('separateSettings').checked;$('settingsModeToggle').checked=$('separateSettings').checked;syncSettingsDisclosure();$('campaignApplied').checked=v.campaignApplied===true;$('groupMode').checked=v.groupMode===true;syncSeparate();update();}
function toast(text){setText('toast',text);$('toast').classList.add('visible');clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>$('toast').classList.remove('visible'),2800);}
function report(){
  if(!lastValid)return '';
  const {values:v,result:r}=lastValid;
  return [
    '感謝の受付システム「めぐる」料金試算',
    ...($('facilityName').value.trim()?[`施設名：${$('facilityName').value.trim()}`]:[]),
    `表示期間：${period==='year'?'年間（月間条件×12）':'月間'}`,'',
    '【施設の条件・計算前提】',
    `客室数：${count(v.rooms)}室 / 客室稼働率：${count(v.occupancy)}％ / DOR：${count(v.dor)}人`,
    `月あたり営業日数：${count(v.days)}日 / 平均泊数：${count(v.stay)}泊` ,
    ...(v.groupMode?[`個人客は1室＝1組。団体の客室比率 ${percent(v.groupRoomRate)} / 平均使用 ${count(v.groupRooms)}室／組 / 団体DOR ${count(v.groupDor)}人`,`団体の心付け：発生率 ${percent(v.groupTipRate)} / 平均額 ${money(v.groupAverageTip)}（${v.separateSettings?'現金':'共通'}）`,...(v.separateSettings?[`団体のキャッシュレス：発生率 ${percent(v.groupCashlessTipRate)} / 平均額 ${money(v.groupCashlessAverageTip)}`]:[])]:[`1組あたり利用客室数：${count(v.roomsPerGroup)}室`]),
    `1日平均：稼働客室 約${count(dailyVolumes(v).occupied)}室 / 宿泊 約${count(dailyVolumes(v).groups)}組`,
    `心付けを贈る組数（1日平均）：現金 約${count(r.cashTransactions/(v.days*r.multiplier))}組 / キャッシュレス 約${count(r.cashlessTransactions/(v.days*r.multiplier))}組`,
    `宿泊組数の配分：現金 ${percent(v.cashRate)} / キャッシュレス（めぐる）${percent(v.cashlessRate)}` ,
    `${v.groupMode?'個人客の':''}現金：発生率 ${percent(v.tipRate)} / 1組あたり平均額 ${money(v.averageTip)}`,
    `${v.groupMode?'個人客の':''}キャッシュレス：発生率 ${percent(v.separateSettings?v.cashlessTipRate:v.tipRate)} / 1組あたり平均額 ${money(v.separateSettings?v.cashlessAverageTip:v.averageTip)}`,
    `システム利用料率：${count(v.feeRate)}％（決済手数料込み。現金分には適用しません）`,
    `初期費用：${money(v.initialFee)} / 月額費用：${money(v.monthlyFee)}`,'',
    ...(v.groupMode?[`1日平均の利用内訳：個人客 ${count(dailyVolumes(v).individualGroups)}組（${count(dailyVolumes(v).individualOccupied)}室）／団体 ${count(dailyVolumes(v).groupGroups)}組（${count(dailyVolumes(v).groupOccupied)}室）`]:[]),
    '【試算結果】',
    `適用プラン：${planName(v)} ${percent(v.feeRate)}（決済手数料込み）`,
    `宿泊組数：${resultCount(r.groups)}組 / 延べ宿泊人数：${resultCount(r.peopleNights)}人泊`,
    `心付け全体の想定件数：${resultCount(r.transactions)}件`,
    `心付け全体の額（手数料控除前）：${money(r.gross)}`,
    `現金の受取見込額（めぐるの手数料対象外）：${money(r.cashGross)} / ${resultCount(r.cashTransactions)}件`,
    `うちキャッシュレス（めぐる経由）の額：${money(r.cashlessGross)} / ${resultCount(r.cashlessTransactions)}件`,
    `システム利用料（決済手数料込み）：${money(r.fee)}`,
    `固定費用：${money(r.fixed)}`,
    `キャッシュレスの受取見込額（利用料控除後）：${money(r.net)}`,
    `現金＋キャッシュレスの総受取見込額：${money(r.totalNet)}`,
    ...(v.initialFee!==0?[`めぐる初期費用控除後（初回のみ）：${money(r.firstNet)}`,`総受取額の初期費用控除後（初回のみ）：${money(r.firstTotalNet)}`]:[]),'',
    v.groupMode?'個人客は個人分の客室数÷平均泊数、団体は団体分の客室数÷平均使用客室数÷平均泊数から組数を算出。各発生率・平均額で計算して合算。':'宿泊組数＝客室数×稼働率×営業日数÷平均泊数÷1組あたり利用客室数',
    '宿泊組数を現金・キャッシュレスの比率（合計100％）で振り分け、各方法の発生率・平均額を掛けて合算します。比率は心付け件数・金額の比率ではありません。',
    'DORは延べ宿泊人数の目安に使用し、組単位の流通額には掛けません。',
    '初期値・入力例は説明用の仮置きです。金額は円単位、結果の組数・人数・件数は四捨五入して整数表示（計算中は丸めません）。',
    '現金の心付けに、キャッシュレスという追加の受取手段を加えた場合の参考試算です。',
    '導入前後の差額を計算するものではなく、現金から移行する場合もあるため、キャッシュレス分のすべてが純増になるとは限りません。',
    'キャンペーンは先着100施設・導入から1年間。試算上の選択はお申し込みや適用確定にはなりません。',
    '返金・税の調整・決済ごとの端数処理は含みません。受取額・増収額を保証するものではありません。'
  ].join('\n');
}
$('calculator').addEventListener('submit',event=>{event.preventDefault();runEstimate();});
$('calculator').addEventListener('input',event=>{
  if(event.target.id==='simpleEstimate')return;
  const target=event.target;
  if(target.id==='settingsModeToggle'){syncSettingsDisclosure();return;}
  autoNumbers.delete(target.dataset.for??target.id);
  for(const id of dailyCountIds){const note=$(id+'-limit-note');if(note){note.hidden=true;note.textContent='';delete note.dataset.state;}}
  if(target.type==='number'&&!target.readOnly&&target.value.trim()!==''&&Number.isFinite(Number(target.value))){const current=Number(target.value);if(roundInput(current)!==current||(target.value.split('.')[1]?.length||0)>2)target.value=inputDisplay(current);}
  if(target.matches('[data-for]'))$(target.dataset.for).value=target.value;
  const key=target.dataset.for??target.id;
  if(['cashRate','cashlessRate'].includes(key)&&$(key).value.trim()!==''){const rate=Number($(key).value);if(Number.isFinite(rate)&&rate>=0&&rate<=100)setAutoNumber(key==='cashRate'?'cashlessRate':'cashRate',100-rate);}
  if(['separateSettings','commonSettings'].includes(target.id)){const separateControl=$('separateSettings');if(separateControl.checked&&!separateControl.dataset.used){setAutoNumber('cashlessTipRate',readNumber('tipRate'));setAutoNumber('cashlessAverageTip',readNumber('averageTip'));setAutoNumber('groupCashlessTipRate',readNumber('groupTipRate'));setAutoNumber('groupCashlessAverageTip',readNumber('groupAverageTip'));separateControl.dataset.used='true';}resetDailyFromRates();syncSeparate();}
  if(target.id==='groupMode')resetDailyFromRates();
  if(['rooms','occupancy','dor'].includes(key))for(const button of document.querySelectorAll('[data-preset]'))button.classList.remove('is-selected');

  update();
});
$('calculator').addEventListener('change',event=>{
 const input=event.target;if(input.type!=='number'||input.readOnly||input.value.trim()==='')return;
 const current=Number(input.value);if(!Number.isFinite(current))return;
 const rounded=roundInput(current);if(current===rounded)return;
 input.value=inputDisplay(rounded);autoNumbers.delete(input.id);input.dispatchEvent(new Event('input',{bubbles:true}));
});
$('calculator').addEventListener('focusout',event=>{if(dailyCountIds.includes(event.target.id)&&normalizeDailyLimits(event.target.id))update();});
$('simpleEstimate').addEventListener('change',()=>{
  if(!$('simpleEstimate').checked)return;
  const button=$('calculate');
  button.focus({preventScroll:true});
  button.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'end'});
});
$('facilityName').addEventListener('input',()=>{updateFacility();update();});
for(const b of document.querySelectorAll('[data-preset]'))b.addEventListener('click',()=>{loadValues(presets[b.dataset.preset]);for(const button of document.querySelectorAll('[data-preset]'))button.classList.toggle('is-selected',button===b);toast('入力例を反映しました');});
for(const b of document.querySelectorAll('[data-amount]'))b.addEventListener('click',()=>{const id=b.dataset.amountFor||'averageTip';autoNumbers.delete(id);$(id).value=b.dataset.amount;update();});
for(const p of ['month','year'])$(p).addEventListener('click',()=>{
  if(period===p)return;period=p;for(const key of ['month','year'])$(key).setAttribute('aria-pressed',String(key===p));update();
});
$('reset').addEventListener('click',()=>{
  hasCalculated=false;$('facilityName').value='';updateFacility();period='month';$('month').setAttribute('aria-pressed','true');$('year').setAttribute('aria-pressed','false');delete $('separateSettings').dataset.used;loadValues(DEFAULTS);toast('初期値に戻しました');
});
$('edit-assumptions').addEventListener('click',()=>{
  $('advanced').open=true;$('advanced').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'center'});$('days').focus({preventScroll:true});
});
function preparePrintReport(){
  const estimate=lastValid;if(!estimate)return Promise.resolve(false);
  const generation=++printGeneration;
  const snapshot={values:{...estimate.values},result:{...estimate.result},period,facilityName:$('facilityName').value};
  printReportPromise=createEstimatePage(snapshot).then(canvas=>{
    if(generation!==printGeneration||lastValid!==estimate)return false;
    printReport.replaceChildren(canvas);document.body.classList.add('print-report-ready');return true;
  }).catch(()=>false);
  return printReportPromise;
}
$('print').addEventListener('click',async()=>{
  if(!lastValid||$('print').disabled)return;
  const estimate=lastValid;$('print').disabled=true;
  try{
    let ready=await(printReportPromise||preparePrintReport());
    if(!ready&&lastValid===estimate)ready=await preparePrintReport();
    if(lastValid!==estimate)return;
    if(!ready){toast('印刷用の帳票を作成できませんでした。もう一度お試しください');return;}
    recordingActive=true;queueCurrentRecord();flushEstimateRecord();recordResultActivity('estimate_print_started');window.print();
  }finally{$('print').disabled=!lastValid;}
});
let pdfUrl=null;
$('pdf').addEventListener('click',async()=>{
  if(!lastValid||$('pdf').disabled)return;
  const estimate=lastValid;
  const snapshot={values:{...estimate.values},result:{...estimate.result},period,facilityName:$('facilityName').value};
  $('pdf').disabled=true;setText('pdf-label','PDFを作成中…');
  try{
    const blob=await createEstimatePdf(snapshot);
    if(lastValid!==estimate||period!==snapshot.period)return;
    recordResultActivity('estimate_pdf_generated');
    if(pdfUrl)URL.revokeObjectURL(pdfUrl);pdfUrl=URL.createObjectURL(blob);
    $('pdf-download-link').href=pdfUrl;$('pdf-link-row').hidden=false;
    const link=document.createElement('a');link.href=pdfUrl;
    const date=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
    link.download=`meguru-estimate-${date}-${snapshot.period}.pdf`;
    document.body.append(link);link.click();link.remove();
    toast('PDFを作成しました。保存されない場合は「PDFを開く」から確認できます');
  }catch{toast('PDFを作成できませんでした。「印刷」からPDF保存をお試しください');}
  finally{$('pdf').disabled=!lastValid;setText('pdf-label','PDFを保存');}
});
let detailsBeforePrint=false;
window.addEventListener('beforeprint',()=>{if(lastValid&&!$('result-content').hidden)recordResultActivity('estimate_print_started');detailsBeforePrint=$('advanced').open;if(!document.body.classList.contains('print-report-ready'))$('advanced').open=true;});
window.addEventListener('afterprint',()=>{$('advanced').open=detailsBeforePrint;});
$('copy').addEventListener('click',async()=>{
  if(!lastValid)return;
  recordingActive=true;queueCurrentRecord();flushEstimateRecord();
  const text=report();
  try{await navigator.clipboard.writeText(text);toast('試算結果と計算前提をコピーしました');}
  catch{$('copy-text').value=text;$('copy-dialog').showModal();$('copy-text').focus();$('copy-text').select();}
});

const QUICK_VALUES={
 rooms:[[20,50,100,200],'室'],dor:[[1,1.5,2,2.5,3],'人'],occupancy:[[50,60,70,80,90],'％'],
 cashlessRate:[[0,25,50,75,100],'％'],cashRate:[[0,25,50,75,100],'％'],
 groupRoomRate:[[5,10,20,30,50],'％'],groupCountDaily:[[0.5,1,2,3,5],'組'],groupRooms:[[2,3,5,10],'室'],groupDor:[[1.5,2,2.5,3,4],'人'],
 tipRate:[[1,3,5,10,20,30],'％'],cashlessTipRate:[[1,3,5,10,20,30],'％'],
 groupTipRate:[[5,10,20,30,50],'％'],groupCashlessTipRate:[[5,10,20,30,50],'％'],
 tipDaily:[[0.5,1,2,3,5],'組'],cashlessDaily:[[0.5,1,2,3,5],'組'],groupDaily:[[0.1,0.25,0.5,1,2],'組'],groupCashlessDaily:[[0.1,0.25,0.5,1,2],'組'],
 groupAverageTip:[[1000,2000,3000,5000,10000],'円'],groupCashlessAverageTip:[[1000,2000,3000,5000,10000],'円'],
 days:[[20,25,30,31],'日'],stay:[[1,2,3],'泊'],roomsPerGroup:[[1,2,3,5],'室']
};
function setupQuickValues(){
 for(const [id,[options,unit]] of Object.entries(QUICK_VALUES)){
  const input=$(id),bar=document.createElement('div');bar.className='quick-values';bar.dataset.quickFor=id;bar.setAttribute('role','group');bar.setAttribute('aria-label',`${document.querySelector(`label[for="${id}"]`)?.textContent||id}の入力例`);
  for(const value of options){const button=document.createElement('button');button.type='button';button.dataset.quickValue=String(value);button.textContent=`${plain.format(value)}${unit}`;button.addEventListener('click',()=>{autoNumbers.delete(id);input.value=String(value);input.dispatchEvent(new Event('input',{bubbles:true}));});bar.append(button);}
  input.closest('.number-box').after(bar);
 }
 const note=document.createElement('p');note.className='quick-values-note';note.textContent='選択ボタンは入力の目安です。施設の実情に合わせて自由に入力できます。入力値と自動計算の表示は小数第2位まで（四捨五入）。';(document.querySelector('.step-final')||$('calculator')).append(note);
 for(const input of document.querySelectorAll('#calculator input[type=number]')){const rule=RULES[input.id];input.step=rule?.[2]||/AverageTip|averageTip/.test(input.id)?'1':'0.01';}
}
function syncQuickValues(){
 for(const bar of document.querySelectorAll('[data-quick-for]')){
  const input=$(bar.dataset.quickFor);bar.hidden=input.readOnly;const min=Number(input.min||0),max=input.max===''?Infinity:Number(input.max);
  for(const button of bar.querySelectorAll('button')){const n=Number(button.dataset.quickValue);button.disabled=input.disabled||n<min||n>max;button.setAttribute('aria-pressed',String(n===Number(input.value)));}
 }
}

const STORAGE_KEY='meguru-simulator-v5';
function syncPlan(){
  const campaign=$('campaignApplied').checked;
  setText('campaign-check-hint',campaign?'✓ キャンペーン12％を選択中':'チェックして12％で試算する');
  setText('selected-plan-name',campaign?'キャンペーン適用':'通常プラン');setText('selected-plan-rate',campaign?'12％':'15％');
  $('campaign-option').classList.toggle('is-selected',campaign);
}
function syncSettingsDisclosure(){
  const expanded=$('settingsModeToggle').checked;
  $('settings-mode-options').hidden=!expanded;
  $('settingsModeToggle').setAttribute('aria-expanded',String(expanded));
}
function syncSeparate(){
  const separate=$('separateSettings').checked;
  $('cashless-settings').hidden=!separate;
  $('separateSettings').setAttribute('aria-expanded',String(separate));
  setText('separate-help',separate?'現金・キャッシュレスそれぞれの心付け発生率と平均額を設定できます。':'共通の条件：下の「贈る組の割合・平均額」を両方に使います。');
  $('cashlessTipRate').disabled=!separate;$('cashlessAverageTip').disabled=!separate;
  setText('plan-step-number',separate?'⑤':'④');
  $('method-heading').textContent=separate?'現金の設定':'現金・キャッシュレス共通の設定';
  $('tipRate-help').textContent=separate?'現金に配分した組のうち、心付けを贈る組の割合':'各方法に配分した宿泊組のうち、心付けを贈る組の割合。現金・キャッシュレスに同じ値を使います。';
}
function saveState(){const v=values();if(validate(v).length)return;try{localStorage.setItem(STORAGE_KEY,JSON.stringify({params:v,period,name:$('facilityName').value}));}catch{}}
// Each visit starts with common assumptions; separate settings remain an opt-in.
let starting={...DEFAULTS};
try{
  const currentSaved=localStorage.getItem(STORAGE_KEY)||localStorage.getItem('meguru-simulator-v4');
  const saved=JSON.parse(currentSaved||localStorage.getItem('meguru-simulator-v3')||localStorage.getItem('meguru-simulator-v2'));
  if(saved?.params){starting.groupMode=saved.params.groupMode===true;for(const key of fields)if(typeof saved.params[key]==='number')starting[key]=saved.params[key];if(validate(starting).length)starting={...DEFAULTS};$('facilityName').value=typeof saved.name==='string'?saved.name.slice(0,80):'';period=saved.period==='year'||saved.months===12?'year':'month';}
}catch{}
for(const p of ['month','year'])$(p).setAttribute('aria-pressed',String(p===period));
setupLimitNotes();setupQuickValues();loadValues(starting);updateFacility();
import {recordResultActivity} from './material-activity.mjs?v=20261119-service-guide';
