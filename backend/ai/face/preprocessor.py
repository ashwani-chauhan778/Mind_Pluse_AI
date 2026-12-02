import cv2
import numpy as np

from utils.ai_exceptions import InvalidImageException


class ImagePreprocessor:

    MAX_IMAGE_SIZE = 5 * 1024 * 1024
    MAX_IMAGE_PIXELS = 12_000_000

    @classmethod
    def decode_image(cls, image_bytes: bytes):

        if not image_bytes:
            raise InvalidImageException(
                "Image data is empty"
            )

        if len(image_bytes) > cls.MAX_IMAGE_SIZE:
            raise InvalidImageException(
                "Image size exceeds 5 MB"
            )

        image_array = np.frombuffer(
            image_bytes,
            dtype=np.uint8
        )

        try:
            image = cv2.imdecode(
                image_array,
                cv2.IMREAD_COLOR
            )

        except cv2.error as error:
            raise InvalidImageException(
                "Unable to decode image"
            ) from error

        if image is None:
            raise InvalidImageException(
                "Unable to decode image"
            )

        height, width = image.shape[:2]

        if height * width > cls.MAX_IMAGE_PIXELS:
            raise InvalidImageException(
                "Image resolution is too large"
            )

        return image

    @staticmethod
    def load_image(image_path: str):

        with open(image_path, "rb") as image_file:

            image_bytes = image_file.read(
                ImagePreprocessor.MAX_IMAGE_SIZE + 1
            )

        return ImagePreprocessor.decode_image(image_bytes)