export type DirectGenerationInput = { distanceKm: number; generatedKwhPerKm: number; directKgCo2PerKwh: number };
// Bounded direct generation screening, not GWP100 or a full-vehicle LCA.
export function directGenerationCo2(input: DirectGenerationInput): number {
  const {distanceKm,generatedKwhPerKm,directKgCo2PerKwh}=input;
  if (![distanceKm,generatedKwhPerKm,directKgCo2PerKwh].every(x=>Number.isFinite(x)&&x>=0)) throw new RangeError('Inputs must be finite and nonnegative');
  const result=distanceKm*generatedKwhPerKm*directKgCo2PerKwh;
  if(!Number.isFinite(result))throw new RangeError('Result overflow');
  return result;
}
