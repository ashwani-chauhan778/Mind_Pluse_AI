import api from "./api";

const faceService = {

    analyzeFace: async (imageBlob, signal) => {

        if (!imageBlob || imageBlob.size === 0) {
            throw new Error("Invalid image data");
        }

        const formData = new FormData();

        formData.append(
            "file",
            imageBlob,
            "webcam-frame.jpg"
        );

        const response = await api.post(
            "/api/face/analyze",
            formData,
            {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
                signal,
                timeout: 30000,
            }
        );

        return response.data;
    },
};

export default faceService;