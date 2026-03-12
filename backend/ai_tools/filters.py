import cv2
import numpy as np
from PIL import Image

def cool(image):
    """
    Applies a blueish 'cool' filter to the image.
    """
    img = np.array(image)

    # remove alpha if present
    if img.shape[2] == 4:
        img = img[:, :, :3]

    # split channels
    b, g, r = cv2.split(img)

    # boost blue, slightly reduce red
    b = cv2.add(b, 30)
    r = cv2.subtract(r, 10)

    cool_img = cv2.merge((b, g, r))

    return Image.fromarray(cool_img)

def vintage(image):
    # convert PIL -> numpy
    img = np.array(image)

    # if PNG with alpha channel remove it
    if img.shape[2] == 4:
        img = img[:,:,:3]

    # vintage color effect
    kernel = np.array([
        [0.272, 0.534, 0.131],
        [0.349, 0.686, 0.168],
        [0.393, 0.769, 0.189]
    ])

    vintage_img = cv2.transform(img, kernel)
    vintage_img = np.clip(vintage_img, 0, 255)

    return Image.fromarray(vintage_img.astype(np.uint8))