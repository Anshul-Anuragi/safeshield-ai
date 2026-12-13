from app.services.permission_risk import calculate_risk

class PermissionAgent:

    def run(self, permissions):

        score, dangerous = calculate_risk(permissions)

        return {
            "permission_score": score,
            "dangerous_permissions": dangerous
        }