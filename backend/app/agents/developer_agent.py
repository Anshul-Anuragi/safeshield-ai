from app.ai.developer_trust.model import developer_score


class DeveloperAgent:

    def run(self, developer: str, verified: bool = False, downloads: int = 500, reviews: int = 20) -> dict:
        score = developer_score(verified=verified, downloads=downloads, reviews=reviews)
        return {
            "developer": developer or "Unknown Developer",
            "verified": verified,
            "downloads": downloads,
            "reviews": reviews,
            "developer_score": score,
        }