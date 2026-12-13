HIGH_RISK = {

    "android.permission.READ_SMS",

    "android.permission.SEND_SMS",

    "android.permission.RECEIVE_SMS",

    "android.permission.READ_CONTACTS",

    "android.permission.RECORD_AUDIO",

    "android.permission.ACCESS_FINE_LOCATION",

}

def calculate_risk(permission_list):

    score = 0

    dangerous = []

    for permission in permission_list:

        if permission in HIGH_RISK:

            score += 15

            dangerous.append(permission)

    score = min(score, 100)

    return score, dangerous