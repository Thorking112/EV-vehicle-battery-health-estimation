const fs = require('fs');

const raw = fs.readFileSync('ev_battery_charging_data.csv', 'utf8').trim().split('\n');
const headers = raw[0].split(',');

// Features: 'SOC (%)', 'Voltage (V)', 'Current (A)', 'Battery Temp (°C)', 'Ambient Temp (°C)', 'Charging Duration (min)', 'Efficiency (%)', 'Charging Cycles'
const featureIndexes = [
  headers.indexOf('SOC (%)'),
  headers.indexOf('Voltage (V)'),
  headers.indexOf('Current (A)'),
  headers.indexOf('Battery Temp (°C)'),
  headers.indexOf('Ambient Temp (°C)'),
  headers.indexOf('Charging Duration (min)'),
  headers.indexOf('Efficiency (%)'),
  headers.indexOf('Charging Cycles')
];
const targetIndex = headers.indexOf('Degradation Rate (%)');

const X = [];
const y = [];

for (let i = 1; i < raw.length; i++) {
  const row = raw[i].split(',');
  if (row.length !== headers.length) continue;
  
  const feats = featureIndexes.map(idx => parseFloat(row[idx]));
  X.push(feats);
  y.push(parseFloat(row[targetIndex]));
}

const n = X.length;
const m = X[0].length;

const means = Array(m).fill(0);
const stds = Array(m).fill(0);

for(let i=0; i<n; i++) {
  for(let j=0; j<m; j++) means[j] += X[i][j];
}
for(let j=0; j<m; j++) means[j] /= n;

for(let i=0; i<n; i++) {
  for(let j=0; j<m; j++) stds[j] += Math.pow(X[i][j] - means[j], 2);
}
for(let j=0; j<m; j++) {
  stds[j] = Math.sqrt(stds[j] / n);
  if (stds[j] === 0) stds[j] = 1;
}

// Normalize X
const X_norm = [];
for (let i = 0; i < n; i++) {
  const row = [];
  for (let j = 0; j < m; j++) {
    row.push((X[i][j] - means[j]) / stds[j]);
  }
  X_norm.push(row);
}

// Gradient Descent for Linear Regression
let theta = Array(m+1).fill(0);
const lr = 0.01;
const epochs = 1000;

for (let epoch = 0; epoch < epochs; epoch++) {
  const gradients = Array(m+1).fill(0);
  for (let i = 0; i < n; i++) {
    let pred = theta[0];
    for (let j = 0; j < m; j++) pred += theta[j+1] * X_norm[i][j];
    
    const error = pred - y[i];
    gradients[0] += (2/n) * error;
    for (let j = 0; j < m; j++) {
      gradients[j+1] += (2/n) * error * X_norm[i][j];
    }
  }
  for (let j = 0; j <= m; j++) theta[j] -= lr * gradients[j];
}

// Calculate MSE
let mse = 0;
for (let i = 0; i < n; i++) {
  let pred = theta[0];
  for (let j = 0; j < m; j++) pred += theta[j+1] * X_norm[i][j];
  mse += Math.pow(pred - y[i], 2);
}
mse /= n;

const modelData = {
  features: ['SOC (%)','Voltage (V)','Current (A)','Battery Temp (°C)','Ambient Temp (°C)','Charging Duration (min)','Efficiency (%)','Charging Cycles'],
  intercept: theta[0],
  weights: theta.slice(1),
  means: means,
  stds: stds,
  mse: mse
};

fs.writeFileSync('model_weights.json', JSON.stringify(modelData, null, 2));
console.log("Model successfully trained. MSE:", mse);
