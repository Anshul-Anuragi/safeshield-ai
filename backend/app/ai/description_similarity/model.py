from sentence_transformers import SentenceTransformer, util

# Initialize the model once when the module loads
model = SentenceTransformer("all-MiniLM-L6-v2")

def get_similarity_score(text1: str, text2: str) -> float:
    """Computes semantic similarity between two descriptions."""
    emb1 = model.encode(text1, convert_to_tensor=True)
    emb2 = model.encode(text2, convert_to_tensor=True)
    
    # Calculate cosine similarity and extract the raw float score
    score = util.cos_sim(emb1, emb2).item()
    return score