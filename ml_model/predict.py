import numpy as np
from sklearn.linear_model import LinearRegression

# Dummy training data
X = np.array([[1], [2], [3], [4], [5]])
y = np.array([20, 30, 40, 35, 45])

model = LinearRegression()
model.fit(X, y)

# Predict next CPU usage
next_time = np.array([[6]])
prediction = model.predict(next_time)
print(f"Predicted CPU usage at time 6: {prediction[0]:.1f}")


