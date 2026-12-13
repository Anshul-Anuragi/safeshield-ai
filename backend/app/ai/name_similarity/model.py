from difflib import SequenceMatcher
import re

OFFICIAL_APPS = [
    {"name": "PhonePe", "package": "com.phonepe.app"},
    {"name": "Groww", "package": "com.nextbillion.groww"},
    {"name": "Zerodha", "package": "com.zerodha.kite3"},
    {"name": "Upstox", "package": "in.upstox.app"},
    {"name": "Angel One", "package": "com.msf.angelmobile"},
    {"name": "ICICI Direct", "package": "com.icicidirect.markets"},
    {"name": "Paytm Money", "package": "com.paytmmoney"},
    {"name": "Paytm", "package": "net.one97.paytm"},
]


def _normalize(text: str) -> str:
    return re.sub(r"[^a-z0-9]", "", (text or "").lower())


def find_similar(app_name: str, package_name: str = "") -> dict:
    clean_input = (app_name or "").strip()
    primary_token = re.split(r"[\s\-:|]+", clean_input)[0] if clean_input else ""

    best_app = OFFICIAL_APPS[0]
    best_score = 0.0

    for official in OFFICIAL_APPS:
        off_name = official["name"]
        # Compare full string and primary brand token to catch "Growww - Stocks & Mutual Funds"
        full_ratio = SequenceMatcher(None, _normalize(clean_input), _normalize(off_name)).ratio()
        token_ratio = SequenceMatcher(None, _normalize(primary_token), _normalize(off_name)).ratio()
        score = max(full_ratio, token_ratio)
        if score > best_score:
            best_score = score
            best_app = official

    is_official_package = bool(package_name and package_name == best_app["package"])

    return {
        "official_app": best_app["name"],
        "official_package": best_app["package"],
        "is_official_package": is_official_package,
        "similarity": round(float(best_score), 4),
    }