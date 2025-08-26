import pandas as pd
import numpy as np

# Dummy IoT sensor data
data = pd.DataFrame({
    'asset_id': np.arange(1,6),
    'temperature': [45, 55, 47, 80, 60],
    'vibration': [0.3, 0.5, 0.2, 1.2, 0.4]
})

# ETL: simple cleaning
data['temperature'] = data['temperature'].fillna(data['temperature'].mean())

# Anomaly detection: flag if temp > 70 or vibration > 1
data['anomaly'] = np.where((data['temperature']>70) | (data['vibration']>1), 1, 0)

print("Anomaly report:\n", data)
