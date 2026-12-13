def calculate(
    permission,
    logo,
    name,
    description,
    developer,
):
    WEIGHTS = {
        "permission": 0.20,
        "logo": 0.30,
        "name": 0.20,
        "description": 0.20,
        "developer": 0.10
    }

    # Calculate risk score dynamically using the WEIGHTS dictionary
    risk = (
        permission * WEIGHTS["permission"] +
        logo * WEIGHTS["logo"] +
        name * WEIGHTS["name"] +
        description * WEIGHTS["description"] +
        developer * WEIGHTS["developer"]
    )

    # Return the score wrapped in a structured dictionary
    return {
        "risk_score": risk
    }