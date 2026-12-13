def developer_score(
    verified,
    downloads,
    reviews
):

    score = 100

    if not verified:
        score -= 40

    if downloads < 1000:
        score -= 20

    if reviews < 50:
        score -= 20

    return score