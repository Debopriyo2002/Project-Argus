import pandas as pd


def privilege_score(level):

    scores = {
        "user": 10,
        "power-user": 25,
        "admin": 45,
        "service-account": 35
    }

    return scores.get(level, 0)


def sprawl_score(system_count):

    if system_count >= 7:
        return 40

    elif system_count >= 5:
        return 30

    elif system_count >= 3:
        return 20

    return 10


def inactive_score(days):

    if days > 45:
        return 40

    elif days > 30:
        return 25

    elif days > 15:
        return 10

    return 0


def calculate_risk(users):

    users["system_count"] = users[
        "systems_access"
    ].apply(
        lambda x: len(str(x).split("|"))
    )

    users["risk_score"] = (
        users["privilege_level"].apply(
            privilege_score
        )
        +
        users["system_count"].apply(
            sprawl_score
        )
        +
        users["days_inactive"].apply(
            inactive_score
        )
    )

    return users