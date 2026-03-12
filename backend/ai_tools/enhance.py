import cv2
import mediapipe as mp
import numpy as np
from PIL import Image

mp_face = mp.solutions.face_detection

def face_enhance(image):

    # convert PIL to numpy
    img = np.array(image)

    # remove alpha channel if present
    if img.shape[2] == 4:
        img = img[:, :, :3]

    with mp_face.FaceDetection(model_selection=1) as detector:

        results = detector.process(cv2.cvtColor(img, cv2.COLOR_BGR2RGB))

        if results.detections:

            for detection in results.detections:

                box = detection.location_data.relative_bounding_box

                h, w, _ = img.shape

                x = int(box.xmin * w)
                y = int(box.ymin * h)
                bw = int(box.width * w)
                bh = int(box.height * h)

                # prevent out-of-bounds
                x = max(0, x)
                y = max(0, y)

                face = img[y:y+bh, x:x+bw]

                face = cv2.detailEnhance(face, sigma_s=1, sigma_r=1)

                img[y:y+bh, x:x+bw] = face

    return Image.fromarray(img)