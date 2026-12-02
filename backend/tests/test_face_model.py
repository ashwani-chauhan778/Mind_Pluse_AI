import time

from deepface import DeepFace


def main():

    print("=" * 60)
    print("MindPulse AI - Facial Expression Model Test")
    print("=" * 60)

    start_time = time.perf_counter()

    try:
        print("\nLoading pretrained expression model...\n")

        model = DeepFace.build_model(
            model_name="Emotion",
            task="facial_attribute"
        )

        elapsed_time = time.perf_counter() - start_time

        print("\nModel loaded successfully")
        print(f"Model class: {type(model).__name__}")
        print(f"Loading time: {elapsed_time:.2f} seconds")

        print("\n" + "=" * 60)
        print("MODEL LOAD TEST PASSED")
        print("=" * 60)

    except Exception as error:

        print("\nMODEL LOAD TEST FAILED")
        print(f"Error type: {type(error).__name__}")
        print(f"Error message: {error}")

        raise


if __name__ == "__main__":
    main()