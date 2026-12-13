class ReportAgent:

    def run(self, data: dict) -> list[str]:
        reasons = []

        if data.get("is_official_package") and data.get("developer", 0) >= 80:
            reasons.append(
                f"Package ID matches verified official app ({data.get('official_app', 'Official')})."
            )
            if data.get("permission", 0) <= 30:
                reasons.append("Permissions are within normal limits for this category.")
            return reasons

        if data.get("permission", 0) >= 30:
            reasons.append(
                f"Dangerous permissions detected (score: {data['permission']}/100, e.g. SMS/Contacts/Location access)."
            )

        if data.get("name", 0) >= 0.70 and not data.get("is_official_package"):
            reasons.append(
                f"App name closely mimics '{data.get('official_app', 'official app')}' ({round(data['name'] * 100)}% similarity) with an unofficial package ID."
            )

        if data.get("logo", 0) >= 0.70 and not data.get("is_official_package"):
            reasons.append(
                f"Brand/logo signature resembles '{data.get('official_app', 'official app')}' ({round(data['logo'] * 100)}% match)."
            )

        if data.get("developer", 100) < 60:
            reasons.append(
                f"Developer trust score is low ({data['developer']}/100) — unverified publisher or low install history."
            )

        if not reasons:
            reasons.append("No major impersonation or permission anomalies detected.")

        return reasons