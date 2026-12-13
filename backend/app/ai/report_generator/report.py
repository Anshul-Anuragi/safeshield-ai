def generate(result):

    reasons=[]

    if result["logo"]>85:
        reasons.append(
            "Logo almost identical to official app."
        )

    if result["permission"]>70:
        reasons.append(
            "Dangerous permissions requested."
        )

    if result["name"]>90:
        reasons.append(
            "App name closely resembles an official app."
        )

    if result["developer"]<40:
        reasons.append(
            "Developer has low trust score."
        )

    return reasons