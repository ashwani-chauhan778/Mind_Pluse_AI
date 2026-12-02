import logging

from fastapi import (
    APIRouter,
    Depends,
    UploadFile,
    File,
    HTTPException,
    status
)

from starlette.concurrency import run_in_threadpool

from schemas.face_schema import FaceAnalysisResponse

from services.face_service import analyze_face_safely

from utils.ai_exceptions import (
    InvalidImageException,
    NoFaceDetectedException,
    MultipleFacesDetectedException
)

from middleware.auth_middleware import get_current_user


logger = logging.getLogger(__name__)


router = APIRouter(
    prefix="/api/face",
    tags=["Facial Expression Analysis"]
)


MAX_IMAGE_SIZE = 5 * 1024 * 1024


ALLOWED_IMAGE_TYPES = {
    "image/jpeg",
    "image/png",
    "image/webp"
}


@router.post(
    "/analyze",
    response_model=FaceAnalysisResponse
)
async def analyze_face(

    file: UploadFile = File(...),

    current_user=Depends(get_current_user)

):

    try:

        if file.content_type not in ALLOWED_IMAGE_TYPES:

            raise HTTPException(
                status_code=status.HTTP_415_UNSUPPORTED_MEDIA_TYPE,
                detail={
                    "code": "UNSUPPORTED_IMAGE_TYPE",
                    "message": "Only JPEG, PNG and WebP images are supported."
                }
            )

        image_bytes = await file.read(
            MAX_IMAGE_SIZE + 1
        )

        if len(image_bytes) > MAX_IMAGE_SIZE:

            raise HTTPException(
                status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
                detail={
                    "code": "IMAGE_TOO_LARGE",
                    "message": "Image size must not exceed 5 MB."
                }
            )

        result = await run_in_threadpool(
            analyze_face_safely,
            image_bytes
        )

        return result

    except HTTPException:

        raise

    except InvalidImageException as error:

        raise HTTPException(
            status_code=400,
            detail={
                "code": "INVALID_IMAGE",
                "message": str(error)
            }
        )

    except NoFaceDetectedException as error:

        raise HTTPException(
            status_code=422,
            detail={
                "code": "NO_FACE_DETECTED",
                "message": str(error)
            }
        )

    except MultipleFacesDetectedException as error:

        raise HTTPException(
            status_code=422,
            detail={
                "code": "MULTIPLE_FACES_DETECTED",
                "message": str(error)
            }
        )

    except Exception:

        logger.exception("Facial expression analysis failed")

        raise HTTPException(
            status_code=500,
            detail={
                "code": "ANALYSIS_FAILED",
                "message": "Unable to analyze the facial expression."
            }
        )

    finally:

        await file.close()