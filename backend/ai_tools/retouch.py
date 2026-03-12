import cv2
import numpy as np
from PIL import Image, ImageEnhance

def skin_smooth(image):
    """
    Smooth skin using bilateral filter
    """
    img = np.array(image)
    blur = cv2.bilateralFilter(img, 15, 75, 75)
    return Image.fromarray(blur)

def brightness(image, factor=1.0):
    """
    Adjust brightness.
    factor > 1 -> brighter
    factor < 1 -> darker
    """
    enhancer = ImageEnhance.Brightness(image)
    return enhancer.enhance(factor)

def contrast(image, factor=1.0):
    """
    Adjust contrast.
    factor > 1 -> higher contrast
    factor < 1 -> lower contrast
    """
    enhancer = ImageEnhance.Contrast(image)
    return enhancer.enhance(factor)

def saturation(image, factor=1.0):
    """
    Adjust saturation/color intensity.
    factor > 1 -> more saturated
    factor < 1 -> less saturated
    """
    enhancer = ImageEnhance.Color(image)
    return enhancer.enhance(factor)

def sharpen(image, factor=1.0):
    """
    Sharpen the image.
    factor not used for now, can be added for adjustable sharpening.
    """
    img = np.array(image)
    kernel = np.array([
        [-1,-1,-1],
        [-1,9,-1],
        [-1,-1,-1]
    ])
    sharp = cv2.filter2D(img, -1, kernel)
    return Image.fromarray(sharp)