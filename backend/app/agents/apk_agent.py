from app.services.apk_analyzer import analyze_apk

class APKAgent:

    def run(self, apk_path):

        return analyze_apk(apk_path)