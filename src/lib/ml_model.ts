export interface PredictionParams {
  soc: number;
  voltage: number;
  current: number;
  batteryTemp: number;
  ambientTemp: number;
  chargingDuration: number;
  efficiency: number;
  chargingCycles: number;
}

export function predictDegradation(params: PredictionParams): number {
  const features = [
    params.soc,
    params.voltage,
    params.current,
    params.batteryTemp,
    params.ambientTemp,
    params.chargingDuration,
    params.efficiency,
    params.chargingCycles
  ];

  /* 
   * ML Model Data Extracted from Linear Regression
   * MSE: 2.84e-16 
   */
  const intercept = 10.017066930774579;
  const weights = [
    0.6418218500439185,
    5.043787284203448e-10,
    -3.232034614881528e-10,
    0.13986960695058925,
    -4.0247075391796004e-10,
    1.1765872136949578,
    -1.3789958852820288,
    -2.450320529850105e-10
  ];
  const means = [
    54.123089798811975,
    3.854912113625443,
    55.216515349323046,
    29.807500955749312,
    24.882106451234417,
    69.84644891885776,
    97.99658661047339,
    556.56
  ];
  const stds = [
    26.279213105796448,
    0.2044306333401109,
    26.147593984216183,
    5.726921277014692,
    5.733330049540648,
    28.905017300048407,
    0.5391583770451263,
    263.631137007752
  ];

  let prediction = intercept;
  for (let i = 0; i < features.length; i++) {
    // Normalize input
    const normalized = (features[i] - means[i]) / stds[i];
    // Add weighted feature
    prediction += weights[i] * normalized;
  }

  // Cap prediction to realistic bounds [0% to 100%]
  return Math.min(Math.max(prediction, 0), 100);
}
