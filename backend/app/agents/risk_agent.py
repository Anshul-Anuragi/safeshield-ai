class RiskAgent:

    def run(self, permission: float, logo: float, name: float, developer: float, is_official_package: bool = False) -> dict:
        if is_official_package and developer >= 80:
            # Verified official package with trusted developer
            risk = max(5.0, permission * 0.25 + (100 - developer) * 0.2)
        else:
            # Impersonation risk: high name/logo similarity WITHOUT official package
            risk = (
                permission * 0.25
                + logo * 100 * 0.25
                + name * 100 * 0.30
                + (100 - developer) * 0.20
            )

        risk = min(max(risk, 0.0), 100.0)

        if risk >= 70:
            level = "HIGH"
            verdict = "FAKE / HIGH RISK"
        elif risk >= 40:
            level = "MEDIUM"
            verdict = "SUSPICIOUS"
        else:
            level = "LOW"
            verdict = "SAFE / OFFICIAL"

        return {
            "risk": round(risk, 2),
            "level": level,
            "verdict": verdict,
        }