// Decimal presentation and input normalization. Calculation values stay precise.
export function roundInput(value){
 if(!Number.isFinite(value))return value;
 const adjusted=value+Math.sign(value)*Number.EPSILON*Math.max(1,Math.abs(value));
 const rounded=Math.round(adjusted*100)/100;
 return Object.is(rounded,-0)?0:rounded;
}
export function inputDisplay(value){return Number.isFinite(value)?String(roundInput(value)):'';}

export function boundCount(value,limit){
 if(!Number.isFinite(value)||!Number.isFinite(limit)||value<0||limit<0)return {value,adjusted:false};
 return {value:Math.min(value,limit),adjusted:value>limit};
}
