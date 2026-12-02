import cv2

from utils.ai_exceptions import (
    InvalidImageException,
    NoFaceDetectedException,
    MultipleFacesDetectedException
)


class FaceDetector:

    def __init__(self):

        cascade_path = (
            cv2.data.haarcascades
            + "haarcascade_frontalface_default.xml"
        )

        self.detector = cv2.CascadeClassifier(cascade_path)

        if self.detector.empty():
            raise RuntimeError("Failed to load face detector")

    def detect(self, image):

        if image is None or image.size == 0:
            raise InvalidImageException("Invalid input image")

        gray_image = cv2.cvtColor(
            image,
            cv2.COLOR_BGR2GRAY
        )

        faces = self.detector.detectMultiScale(
            gray_image,
            scaleFactor=1.1,
            minNeighbors=5,
            minSize=(48, 48)
        )

        return faces

    def extract_face(self, image):

        faces = self.detect(image)

        if len(faces) == 0:
            raise NoFaceDetectedException(
                "No face detected in the image"
            )

        if len(faces) > 1:
            raise MultipleFacesDetectedException(
                "Multiple faces detected. Please provide a single face."
            )

        x, y, width, height = map(int, faces[0])

        face_image = image[
            y:y + height,
            x:x + width
        ]

        bounding_box = {
            "x": x,
            "y": y,
            "width": width,
            "height": height
        }

        return face_image, bounding_box