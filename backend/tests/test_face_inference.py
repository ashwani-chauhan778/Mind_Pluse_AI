import json
import time

from pathlib import Path
from services.face_service import FaceAnalysisService


def main():

    print("=" * 60)
    print("MindPulse AI - Facial Expression Inference Test")
    print("=" * 60)

    image_path = (
        Path(__file__).resolve().parent
        / "test_images"
        / "sample.jpg"
    )

    if not image_path.exists():

        print("Test image not found")
        print(f"Expected location: {image_path}")

        return

    try:

        print("\nInitializing face analysis service...")

        start_time = time.perf_counter()

        service = FaceAnalysisService()

        loading_time = time.perf_counter() - start_time

        print(f"Service loaded in {loading_time:.2f} seconds")

        print("\nReading test image...")

        with open(image_path, "rb") as image_file:

            image_bytes = image_file.read(
                5 * 1024 * 1024 + 1
            )

        print("Running facial expression inference...\n")

        result = service.analyze_image(image_bytes)

        print(json.dumps(result, indent=4))

        print("\n" + "=" * 60)
        print("FACE INFERENCE TEST PASSED")
        print("=" * 60)

    except Exception as error:

        print("\nFACE INFERENCE TEST FAILED")

        print(f"Error type: {type(error).__name__}")

        print(f"Error message: {error}")

        raise


if __name__ == "__main__":

    main()