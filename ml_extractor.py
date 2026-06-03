import os
import pandas as pd
import numpy as np

# ===============================
# STEP 1 – Load and Prepare Data
# ===============================
data = pd.read_csv("ev_battery_charging_data.csv")

# Select numeric columns
features = ['SOC (%)','Voltage (V)','Current (A)', 'Battery Temp (°C)','Ambient Temp (°C)', 'Charging Duration (min)','Efficiency (%)', 'Charging Cycles']
X = data[features].values
y = data['Degradation Rate (%)'].values

# Normalize features
mean_x = X.mean(axis=0)
std_x = X.std(axis=0)
X_norm = (X - mean_x) / std_x

# Train-test split (80-20)
split = int(0.8 * len(X_norm))
X_train, X_test = X_norm[:split], X_norm[split:]
y_train, y_test = y[:split], y[split:]

# =====================================================
# STEP 2 – Algorithm 1: Linear Regression (Normal Eqn)
# =====================================================
Xb = np.c_[np.ones((X_train.shape[0], 1)), X_train]
theta_best = np.linalg.inv(Xb.T @ Xb) @ Xb.T @ y_train

Xb_test = np.c_[np.ones((X_test.shape[0], 1)), X_test]
y_pred_lr = Xb_test @ theta_best
mse_lr = np.mean((y_test - y_pred_lr)**2)

print("Linear Regression MSE:", mse_lr)
print("Linear Regression Intercept:", theta_best[0])
print("Linear Regression Weights:", theta_best[1:])
print("Feature Means:", mean_x)
print("Feature Stds:", std_x)

import json
with open('model_weights.json', 'w') as f:
    json.dump({
        'features': features,
        'intercept': theta_best[0],
        'weights': theta_best[1:].tolist(),
        'means': mean_x.tolist(),
        'stds': std_x.tolist(),
        'mse': mse_lr
    }, f)

