class AIException(Exception):

    pass


class InvalidImageException(AIException):

    pass


class NoFaceDetectedException(AIException):

    pass


class MultipleFacesDetectedException(AIException):

    pass