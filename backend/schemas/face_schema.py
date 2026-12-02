from pydantic import BaseModel, Field


class BoundingBox(BaseModel):

    x: int = Field(ge=0)
    y: int = Field(ge=0)

    width: int = Field(gt=0)
    height: int = Field(gt=0)


class EmotionScores(BaseModel):

    angry: float = Field(ge=0, le=100)
    disgust: float = Field(ge=0, le=100)
    fear: float = Field(ge=0, le=100)
    happy: float = Field(ge=0, le=100)
    sad: float = Field(ge=0, le=100)
    surprise: float = Field(ge=0, le=100)
    neutral: float = Field(ge=0, le=100)


class FaceAnalysisResponse(BaseModel):

    success: bool

    dominant_emotion: str

    confidence: float = Field(ge=0, le=100)

    emotion_scores: EmotionScores

    bounding_box: BoundingBox

    processing_time_ms: float = Field(ge=0)

    model: str

    disclaimer: str