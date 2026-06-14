import pandas as pd

from risk_engine import calculate_risk

users = pd.read_csv(
    "data/identity_users.csv"
)

results = calculate_risk(users)

print(
    results[
        [
            "user_id",
            "username",
            "risk_score"
        ]
    ]
    .sort_values(
        "risk_score",
        ascending=False
    )
    .head(10)
)