from PIL import Image
import open_clip
import torch

model, preprocess = open_clip.create_model_and_transforms(
    "ViT-B-32",
    pretrained="laion2b_s34b_b79k"
)

def encode(image_path):

    image = preprocess(
        Image.open(image_path)
    ).unsqueeze(0)

    with torch.no_grad():

        return model.encode_image(image)