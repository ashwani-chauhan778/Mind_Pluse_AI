import time
from threading import Lock

from ai.face.detector import FaceDetector
from ai.face.preprocessor import ImagePreprocessor
from ai.face.classifier import EmotionClassifier


class FaceAnalysisService:

    def __init__(self):

        self.detector = FaceDetector()
        self.classifier = EmotionClassifier()

    def analyze_image(self, image_bytes: bytes):

        start_time = time.perf_counter()

        # Step 1: Decode and validate image
        image = ImagePreprocessor.decode_image(
            image_bytes
        )

        # Step 2: Detect and extract face
        face_image, bounding_box = (
            self.detector.extract_face(image)
        )

        # Step 3: Predict facial expression
        prediction = self.classifier.predict(
            face_image
        )

        # Step 4: Calculate processing time
        processing_time = (
            time.perf_counter() - start_time
        ) * 1000

        # Step 5: Generate structured response
        return {
            "success": True,

            "dominant_emotion": (
                prediction["dominant_emotion"]
            ),

            "confidence": prediction["confidence"],

            "emotion_scores": (
                prediction["emotion_scores"]
            ),

            "bounding_box": bounding_box,

            "processing_time_ms": round(
                processing_time, 2
            ),

            "model": "DeepFace Emotion CNN",

            "disclaimer": (
                "This result represents a model-estimated "
                "facial expression, not a person's actual "
                "emotional or mental health condition."
            )
        }


# Singleton service instance
_face_service = None

# Lock for thread-safe service initialization
_service_lock = Lock()

# Lock for thread-safe model inference
_inference_lock = Lock()


def get_face_service():

    global _face_service

    with _service_lock:

        if _face_service is None:

            _face_service = FaceAnalysisService()

    return _face_service


def analyze_face_safely(image_bytes: bytes):

    service = get_face_service()

    with _inference_lock:

        return service.analyze_image(image_bytes)