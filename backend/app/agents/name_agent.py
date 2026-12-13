from app.ai.name_similarity.model import find_similar


class NameAgent:

    def run(self, app_name: str, package_name: str = "") -> dict:
        return find_similar(app_name, package_name)