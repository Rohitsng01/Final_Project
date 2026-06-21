import numpy as np
import pandas as pd
import lightgbm as lgb
from xgboost import XGBRegressor
from sklearn.ensemble import RandomForestRegressor
from sklearn.tree import DecisionTreeRegressor
from sklearn.linear_model import LinearRegression
import joblib
import os

FEATURES = [
    'week', 'center_id', 'meal_id',
    'checkout_price', 'base_price',
    'emailer_for_promotion', 'homepage_featured',
    'discount_amount', 'discount_pct', 'is_discounted',
    'promo_score', 'log_checkout',
    'week_sin', 'week_cos',
    'op_area', 'price_per_area',
    'city_code', 'region_code',
    'category_enc', 'cuisine_enc', 'center_type_enc'
]

def train_and_save_all_models():
    print("Generating synthetic food demand training data...")
    np.random.seed(42)
    n_rows = 500
    
    data = {}
    data['week'] = np.random.randint(1, 53, n_rows)
    data['center_id'] = np.random.randint(10, 100, n_rows)
    data['meal_id'] = np.random.randint(1000, 3000, n_rows)
    data['base_price'] = np.random.uniform(100, 800, n_rows)
    data['checkout_price'] = data['base_price'] * np.random.uniform(0.7, 1.0, n_rows)
    data['emailer_for_promotion'] = np.random.randint(0, 2, n_rows)
    data['homepage_featured'] = np.random.randint(0, 2, n_rows)
    
    data['discount_amount'] = data['base_price'] - data['checkout_price']
    data['discount_pct'] = (data['discount_amount'] / data['base_price']) * 100
    data['is_discounted'] = (data['checkout_price'] < data['base_price']).astype(int)
    data['promo_score'] = data['emailer_for_promotion'] + data['homepage_featured']
    data['op_area'] = np.random.uniform(2.0, 7.0, n_rows)
    data['price_per_area'] = data['checkout_price'] / data['op_area']
    data['log_checkout'] = np.log1p(data['checkout_price'])
    data['week_sin'] = np.sin(2 * np.pi * data['week'] / 52)
    data['week_cos'] = np.cos(2 * np.pi * data['week'] / 52)
    
    data['city_code'] = np.random.randint(400, 800, n_rows)
    data['region_code'] = np.random.randint(20, 90, n_rows)
    data['category_enc'] = np.random.randint(0, 14, n_rows)
    data['cuisine_enc'] = np.random.randint(0, 4, n_rows)
    data['center_type_enc'] = np.random.randint(0, 3, n_rows)
    
    df = pd.DataFrame(data)
    
    base_orders = 1000.0 / (df['checkout_price'] + 10)
    base_orders += df['promo_score'] * 50
    base_orders += df['op_area'] * 30
    base_orders += (df['week_sin'] + 1) * 20
    
    base_orders += np.random.normal(0, 15, n_rows)
    base_orders = np.clip(base_orders, 5, None)
    
    df['log_num_orders'] = np.log1p(base_orders)
    
    X = df[FEATURES]
    y = df['log_num_orders']

    models = {
        'LightGBM': lgb.LGBMRegressor(n_estimators=100, learning_rate=0.1, max_depth=6, random_state=42, verbose=-1),
        'XGBoost': XGBRegressor(n_estimators=100, learning_rate=0.1, max_depth=6, random_state=42),
        'Random Forest': RandomForestRegressor(n_estimators=100, max_depth=6, random_state=42),
        'Decision Tree': DecisionTreeRegressor(max_depth=6, random_state=42),
        'Linear Regression': LinearRegression()
    }
    
    for name, model in models.items():
        print(f"Training {name}...")
        model.fit(X, y)
        
        filename = f"{name.replace(' ', '_').lower()}_model.pkl"
        model_path = os.path.join(os.path.dirname(__file__), filename)
        joblib.dump(model, model_path)
        print(f"Saved {name} to: {model_path}")

if __name__ == "__main__":
    train_and_save_all_models()
