from flask import Flask
from flask_cors import CORS
import pandas as pd

from risk_engine import calculate_risk

app = Flask(__name__)
CORS(app)

users = pd.read_csv(
    "data/identity_users.csv"
)

users = calculate_risk(users)


@app.route("/")
def home():

    return {
        "status": "running",
        "service": "Identity Sprawl Detection Engine",
        "version": "1.0"
    }


@app.route("/api/risks")
def risks():

    return (
        users
        .sort_values(
            "risk_score",
            ascending=False
        )
        .head(50)
        .to_dict(
            orient="records"
        )
    )
@app.route("/api/dashboard")
def dashboard():

    admins = len(
        users[
            users["privilege_level"] == "admin"
        ]
    )

    return {
        "total_users": len(users),
        "critical": len(
            users[users["risk_score"] >= 100]
        ),
        "high": len(
            users[
                (users["risk_score"] >= 70)
                &
                (users["risk_score"] < 100)
            ]
        ),
        "admins": admins,
        "avg_risk": round(
            users["risk_score"].mean(),
            2
        )
    }
@app.route("/api/user/<user_id>")
def get_user(user_id):

    user = users[
        users["user_id"] == user_id
    ]

    if len(user) == 0:
        return {
            "error": "User not found"
        }, 404

    user = user.iloc[0]

    systems = str(
        user["systems_access"]
    ).split("|")

    return {
        "user_id": user["user_id"],
        "username": user["username"],
        "department": user["department"],
        "privilege_level": user["privilege_level"],
        "days_inactive": int(user["days_inactive"]),
        "risk_score": int(user["risk_score"]),
        "blast_radius": len(systems),
        "systems": systems
    }


if __name__ == "__main__":
    app.run(debug=True)