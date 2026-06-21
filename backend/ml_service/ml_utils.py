import numpy as np
import pandas as pd
import hashlib

# Exact order of columns used during model training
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

# Stable mapping dictionaries to generate deterministic IDs and values
RESTAURANT_MAP = {
    'spice kitchen': {'center_id': 55, 'op_area': 4.5, 'city_code': 647, 'region_code': 56, 'center_type_enc': 1},
    'organic kitchen': {'center_id': 24, 'op_area': 3.8, 'city_code': 513, 'region_code': 85, 'center_type_enc': 0},
    'boba express': {'center_id': 76, 'op_area': 2.5, 'city_code': 600, 'region_code': 34, 'center_type_enc': 2},
    'healthy tiffin': {'center_id': 13, 'op_area': 4.0, 'city_code': 450, 'region_code': 77, 'center_type_enc': 0},
    'spicy tiffin': {'center_id': 14, 'op_area': 4.2, 'city_code': 450, 'region_code': 77, 'center_type_enc': 0},
}

CATEGORY_MAP = {
    'biryani': {'meal_id': 1885, 'category_enc': 0, 'cuisine_enc': 0}, # Indian
    'pizza': {'meal_id': 2290, 'category_enc': 1, 'cuisine_enc': 1}, # Italian
    'burger': {'meal_id': 1727, 'category_enc': 2, 'cuisine_enc': 2}, # American
    'sweets': {'meal_id': 1109, 'category_enc': 3, 'cuisine_enc': 0}, # Indian
    'ice-cream': {'meal_id': 1438, 'category_enc': 4, 'cuisine_enc': 2}, # American
    'tiffin': {'meal_id': 2631, 'category_enc': 5, 'cuisine_enc': 0}, # Indian
    'chinese': {'meal_id': 1248, 'category_enc': 6, 'cuisine_enc': 3}, # Chinese
    'fast food': {'meal_id': 1571, 'category_enc': 7, 'cuisine_enc': 2}, # American
}

def get_deterministic_id(name, salt=0, max_val=100, min_val=1):
    """Generates a stable integer ID for unseen restaurants or categories."""
    h = hashlib.md5((str(name) + str(salt)).encode('utf-8')).hexdigest()
    return int(h, 16) % (max_val - min_val) + min_val

def prepare_features(data):
    """
    Transforms the 9 incoming Flask inputs into a single row DataFrame 
    with the 21 features expected by the trained LightGBM model.
    """
    # 1. Extract inputs
    restaurant = str(data.get('restaurant', 'Spice Kitchen')).strip().lower()
    category = str(data.get('category', 'Biryani')).strip().lower()
    week = int(data.get('week', 23))
    checkout_price = float(data.get('checkout_price', 150.0))
    base_price = float(data.get('base_price', 150.0))
    emailer_for_promotion = int(data.get('emailer_for_promotion', 0))
    homepage_featured = int(data.get('homepage_featured', 0))
    
    # 2. Map Restaurant variables (center details)
    if restaurant in RESTAURANT_MAP:
        r_info = RESTAURANT_MAP[restaurant]
        center_id = r_info['center_id']
        op_area = r_info['op_area']
        city_code = r_info['city_code']
        region_code = r_info['region_code']
        center_type_enc = r_info['center_type_enc']
    else:
        # Fallback for dynamic/new restaurants
        center_id = get_deterministic_id(restaurant, salt=1, max_val=100, min_val=10)
        op_area = round(float(get_deterministic_id(restaurant, salt=2, max_val=70, min_val=20)) / 10.0, 1)
        city_code = get_deterministic_id(restaurant, salt=3, max_val=800, min_val=400)
        region_code = get_deterministic_id(restaurant, salt=4, max_val=90, min_val=20)
        center_type_enc = get_deterministic_id(restaurant, salt=5, max_val=3, min_val=0)
        
    # 3. Map Category variables (meal details)
    # Handle partial matches
    cat_match = None
    for k in CATEGORY_MAP.keys():
        if k in category:
            cat_match = CATEGORY_MAP[k]
            break
            
    if cat_match:
        meal_id = cat_match['meal_id']
        category_enc = cat_match['category_enc']
        cuisine_enc = cat_match['cuisine_enc']
    else:
        # Fallback for dynamic/new categories
        meal_id = get_deterministic_id(category, salt=6, max_val=3000, min_val=1000)
        category_enc = get_deterministic_id(category, salt=7, max_val=14, min_val=0)
        cuisine_enc = get_deterministic_id(category, salt=8, max_val=4, min_val=0)

    # 4. Compute engineered features
    discount_amount = base_price - checkout_price
    discount_pct = (discount_amount / base_price * 100.0) if base_price > 0 else 0.0
    is_discounted = 1 if checkout_price < base_price else 0
    promo_score = emailer_for_promotion + homepage_featured
    log_checkout = np.log1p(checkout_price)
    price_per_area = checkout_price / op_area if op_area > 0 else checkout_price / 4.0
    week_sin = np.sin(2 * np.pi * week / 52)
    week_cos = np.cos(2 * np.pi * week / 52)
    
    # 5. Build features dictionary matching original features exactly
    row = {
        'week': week,
        'center_id': center_id,
        'meal_id': meal_id,
        'checkout_price': checkout_price,
        'base_price': base_price,
        'emailer_for_promotion': emailer_for_promotion,
        'homepage_featured': homepage_featured,
        'discount_amount': discount_amount,
        'discount_pct': discount_pct,
        'is_discounted': is_discounted,
        'promo_score': promo_score,
        'log_checkout': log_checkout,
        'week_sin': week_sin,
        'week_cos': week_cos,
        'op_area': op_area,
        'price_per_area': price_per_area,
        'city_code': city_code,
        'region_code': region_code,
        'category_enc': category_enc,
        'cuisine_enc': cuisine_enc,
        'center_type_enc': center_type_enc
    }
    
    # Return as single-row pandas DataFrame matching original order
    return pd.DataFrame([row])[FEATURES]
