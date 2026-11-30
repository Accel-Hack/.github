export const DEFAULTS=Object.freeze({rooms:60,occupancy:75,dor:2,days:30,stay:1,roomsPerGroup:1,groupMode:false,groupRoomRate:20,groupRooms:5,groupDor:2,groupTipRate:10,groupAverageTip:2000,groupCashlessTipRate:10,groupCashlessAverageTip:2000,cashRate:0,cashlessRate:100,tipRate:10,averageTip:1000,separateSettings:false,campaignApplied:false,cashlessTipRate:10,cashlessAverageTip:1000,feeRate:15,initialFee:0,monthlyFee:0});
export const RULES=Object.freeze({rooms:[1,100000,true],occupancy:[0,100],dor:[1,20],days:[1,31,true],stay:[1,365],roomsPerGroup:[1,1000],groupRoomRate:[0,100],groupRooms:[1,100000],groupDor:[1,20],groupTipRate:[0,100],groupAverageTip:[0,1000000],groupCashlessTipRate:[0,100],groupCashlessAverageTip:[0,1000000],cashRate:[0,100],cashlessRate:[0,100],tipRate:[0,100],averageTip:[0,1000000],cashlessTipRate:[0,100],cashlessAverageTip:[0,1000000],feeRate:[0,100],initialFee:[0,10000000],monthlyFee:[0,10000000]});
export function validate(p){
  const errors=Object.entries(RULES).filter(([key,[min,max,integer]])=>{if(p.groupMode&&key==='roomsPerGroup')return false;if(['groupCashlessTipRate','groupCashlessAverageTip'].includes(key)&&(!p.groupMode||!p.separateSettings))return false;if(!p.separateSettings&&['cashlessTipRate','cashlessAverageTip'].includes(key))return false;if(!p.groupMode&&['groupRoomRate','groupRooms','groupDor','groupTipRate','groupAverageTip'].includes(key))return false;const v=p[key]===undefined&&key==='groupDor'?p.dor:p[key]===undefined&&key==='groupCashlessTipRate'?p.groupTipRate:p[key]===undefined&&key==='groupCashlessAverageTip'?p.groupAverageTip:p[key];return typeof v!=='number'||!Number.isFinite(v)||v<min||v>max||(integer&&!Number.isInteger(v));}).map(([key])=>key);
  if(!errors.includes('cashRate')&&!errors.includes('cashlessRate')&&Math.abs(p.cashRate+p.cashlessRate-100)>1e-8)errors.push('cashRate','cashlessRate');
  return errors;
}
export function calculate(p,period='month'){
  if(validate(p).length)throw new RangeError('入力値が範囲外です');
  if(!['month','year'].includes(period))throw new RangeError('集計期間が不正です');
  const multiplier=period==='year'?12:1;
  const occupied=p.rooms*p.occupancy/100*p.days*multiplier;
  const d=dailyVolumes(p),individualGroups=d.individualGroups*p.days*multiplier,groupGroups=d.groupGroups*p.days*multiplier;
  const groups=individualGroups+groupGroups;
  const individualPeopleNights=d.individualOccupied*p.dor*p.days*multiplier;
  const groupPeopleNights=p.groupMode?d.groupOccupied*(p.groupDor===undefined?p.dor:p.groupDor)*p.days*multiplier:0;
  const peopleNights=individualPeopleNights+groupPeopleNights;
  const cashGroups=groups*p.cashRate/100;
  const cashlessGroups=groups-cashGroups;
  const individualCashTransactions=individualGroups*p.cashRate/100*p.tipRate/100;
  const groupCashTransactions=groupGroups*p.cashRate/100*(p.groupMode?p.groupTipRate:0)/100;
  const cashTransactions=individualCashTransactions+groupCashTransactions;
  const individualCashlessTransactions=individualGroups*p.cashlessRate/100*(p.separateSettings?p.cashlessTipRate:p.tipRate)/100;
  const groupClRate=p.separateSettings?(p.groupCashlessTipRate===undefined?p.groupTipRate:p.groupCashlessTipRate):p.groupTipRate;
  const groupClAverage=p.separateSettings?(p.groupCashlessAverageTip===undefined?p.groupAverageTip:p.groupCashlessAverageTip):p.groupAverageTip;
  const groupCashlessTransactions=groupGroups*p.cashlessRate/100*(p.groupMode?groupClRate:0)/100;
  const cashlessTransactions=individualCashlessTransactions+groupCashlessTransactions;
  const cashGross=individualCashTransactions*p.averageTip+groupCashTransactions*(p.groupMode?p.groupAverageTip:0);
  const cashlessGross=individualCashlessTransactions*(p.separateSettings?p.cashlessAverageTip:p.averageTip)+groupCashlessTransactions*(p.groupMode?groupClAverage:0);
  const gross=cashGross+cashlessGross;
  const fee=cashlessGross*p.feeRate/100;
  const fixed=p.monthlyFee*multiplier;
  const net=cashlessGross-fee-fixed;
  return {multiplier,occupied,groups,individualGroups,groupGroups,individualCashTransactions,individualCashlessTransactions,groupCashTransactions,groupCashlessTransactions,individualPeopleNights,groupPeopleNights,peopleNights,cashGroups,cashlessGroups,cashTransactions,cashlessTransactions,transactions:cashTransactions+cashlessTransactions,cashGross,cashlessGross,gross,fee,fixed,net,firstNet:net-p.initialFee,totalNet:cashGross+net,firstTotalNet:cashGross+net-p.initialFee};
}

export function planName(p){return p.campaignApplied?'キャンペーン適用':'通常プラン';}

// Daily volumes share the exact denominators used by the monthly calculation.
export function dailyVolumes(p){
 const occupied=p.rooms*p.occupancy/100;
 const groupOccupied=p.groupMode?occupied*p.groupRoomRate/100:0;
 const individualOccupied=occupied-groupOccupied;
 const individualGroups=p.groupMode?individualOccupied/p.stay:occupied/p.stay/p.roomsPerGroup;
 const groupGroups=p.groupMode?groupOccupied/p.stay/p.groupRooms:0;
 const groups=individualGroups+groupGroups;
 return {occupied,groups,individualOccupied,groupOccupied,individualGroups,groupGroups,cash:individualGroups*p.cashRate/100,cashless:individualGroups*p.cashlessRate/100};
}
export function rateFromDaily(groups,base){
 if(!Number.isFinite(groups)||groups<0||!Number.isFinite(base)||base<0)return NaN;
 return base===0?(groups===0?0:NaN):groups/base*100;
}

export function groupRoomRateFromDaily(groups,p){
 const occupied=p.rooms*p.occupancy/100;
 if(!Number.isFinite(p.groupRooms)||p.groupRooms<=0||!Number.isFinite(p.stay)||p.stay<=0)return NaN;
 return rateFromDaily(groups,occupied/p.groupRooms/p.stay);
}
