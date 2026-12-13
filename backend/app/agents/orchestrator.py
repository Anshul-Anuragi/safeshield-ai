from app.agents.apk_agent import APKAgent
from app.agents.permission_agent import PermissionAgent
from app.agents.name_agent import NameAgent
from app.agents.logo_agent import LogoAgent
from app.agents.developer_agent import DeveloperAgent
from app.agents.risk_agent import RiskAgent
from app.agents.report_agent import ReportAgent


class SafeShieldOrchestrator:

    def __init__(self):
        self.apk = APKAgent()
        self.permission = PermissionAgent()
        self.name = NameAgent()
        self.logo = LogoAgent()
        self.developer = DeveloperAgent()
        self.risk = RiskAgent()
        self.report = ReportAgent()

    def analyze(self, apk_path: str) -> dict:
        apk_data = self.apk.run(apk_path)

        permission_result = self.permission.run(apk_data.get("permissions", []))

        name_result = self.name.run(
            apk_data.get("app_name", ""),
            apk_data.get("package_name", ""),
        )

        logo_result = self.logo.run(
            "icon.png",
            matched_brand=name_result["official_app"],
            name_similarity=name_result["similarity"],
        )

        developer_result = self.developer.run(
            apk_data.get("developer", "Unknown Developer"),
            verified=apk_data.get("verified_developer", False),
            downloads=apk_data.get("downloads", 500),
            reviews=apk_data.get("reviews", 20),
        )

        risk_result = self.risk.run(
            permission_result["permission_score"],
            logo_result["score"],
            name_result["similarity"],
            developer_result["developer_score"],
            is_official_package=name_result.get("is_official_package", False),
        )

        reasons = self.report.run({
            "permission": permission_result["permission_score"],
            "logo": logo_result["score"],
            "name": name_result["similarity"],
            "developer": developer_result["developer_score"],
            "official_app": name_result["official_app"],
            "is_official_package": name_result.get("is_official_package", False),
        })

        return {
            "apk": apk_data,
            "permission": permission_result,
            "name": name_result,
            "logo": logo_result,
            "developer": developer_result,
            "risk": risk_result,
            "report": reasons,
        }