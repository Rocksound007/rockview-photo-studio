import cv2
import numpy as np
from PIL import Image

def remove_object(image, mask):

    img = np.array(image)
    mask = np.array(mask)

    result = cv2.inpaint(img, mask, 3, cv2.INPAINT_TELEA)

    return Image.fromarray(result)
