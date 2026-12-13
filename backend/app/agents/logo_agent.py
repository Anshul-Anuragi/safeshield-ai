import os


class LogoAgent:

    def run(self, image_path: str, matched_brand: str = "Unknown", name_similarity: float = 0.0) -> dict:
        # If an icon file exists and open_clip is available, we could run visual similarity;
        # for MVP vertical slice, combine dataset logo availability with brand impersonation signal.
        has_reference_logo = os.path.exists(
            os.path.join(
                os.path.dirname(__file__),
                "..", "..", "..", "datasets", "logos", f"{matched_brand.lower().replace(' ', '')}.png"
            )
        )
        score = round(min(0.98, max(0.15, name_similarity * (1.02 if has_reference_logo else 0.92))), 4)
        return {
            "matched_logo": matched_brand,
            "score": score,
            "reference_logo_checked": has_reference_logo,
        }