import pandas as pd
from sklearn.linear_model import LinearRegression
import joblib

data = pd.DataFrame({
    'time': [1,2,3,4,5],
    'cpu': [20, 30, 25, 40, 35]
})

X = data[['time']]
y = data['cpu']

model = LinearRegression()
model.fit(X, y)

joblib.dump(model, 'cpu_model.pkl')
print("Model trained successfully")