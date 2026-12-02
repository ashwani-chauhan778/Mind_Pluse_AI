from deepface import DeepFace


class EmotionClassifier:

    def __init__(self):

        self.model = DeepFace.build_model(
            model_name="Emotion",
            task="facial_attribute"
        )

    def predict(self, face_image):

        if face_image is None or face_image.size == 0:
            raise ValueError("Invalid face image")

        results = DeepFace.analyze(
            img_path=face_image,
            actions=["emotion"],
            detector_backend="skip",
            enforce_detection=False,
            align=False,
            silent=True
        )

        if isinstance(results, list):
            if not results:
                raise RuntimeError("No prediction returned")

            result = results[0]
        else:
            result = results

        dominant_emotion = result["dominant_emotion"]

        emotion_scores = {
            emotion: round(float(score), 2)
            for emotion, score in result["emotion"].items()
        }

        confidence = emotion_scores[dominant_emotion]

        return {
            "dominant_emotion": dominant_emotion,
            "confidence": confidence,
            "emotion_scores": emotion_scores
        }