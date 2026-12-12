export function deliveryEnergy(batteryKwh:number,networkLoss:number,chargingEfficiency:number,generationFactor:number){
 if(![batteryKwh,networkLoss,chargingEfficiency,generationFactor].every(Number.isFinite)||batteryKwh<0||networkLoss<0||networkLoss>=1||chargingEfficiency<=0||chargingEfficiency>1||generationFactor<0)throw new RangeError('Invalid energy flow inputs');
 const wallKwh=batteryKwh/chargingEfficiency,generationKwh=wallKwh/(1-networkLoss),wallFactor=generationFactor/(1-networkLoss),batteryFactor=wallFactor/chargingEfficiency,kg=generationKwh*generationFactor;
 if(![wallKwh,generationKwh,wallFactor,batteryFactor,kg].every(Number.isFinite))throw new RangeError('Energy flow overflow');
 return {wallKwh,generationKwh,wallFactor,batteryFactor,kg};
}
