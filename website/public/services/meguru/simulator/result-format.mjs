// Display only. Calculator values are never rounded by this formatter.
export const resultCount=value=>new Intl.NumberFormat('ja-JP',{maximumFractionDigits:0}).format(value);
