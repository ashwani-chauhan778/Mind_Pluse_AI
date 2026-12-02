import { useState, useRef, useCallback, useEffect } from "react";

const useWebcam = () => {

    const videoRef = useRef(null);
    const streamRef = useRef(null);
    const canvasRef = useRef(null);
    const requestIdRef = useRef(0);
    const startingRef = useRef(false);

    const [isCameraActive, setIsCameraActive] = useState(false);
    const [isCameraLoading, setIsCameraLoading] = useState(false);
    const [cameraError, setCameraError] = useState(null);

    // Stop all camera tracks
    const releaseCamera = useCallback(() => {

        requestIdRef.current += 1;
        startingRef.current = false;

        if (streamRef.current) {

            streamRef.current.getTracks().forEach((track) => {
                track.stop();
            });

            streamRef.current = null;
        }

        if (videoRef.current) {
            videoRef.current.srcObject = null;
        }

    }, []);

    // Stop camera
    const stopCamera = useCallback(() => {

        releaseCamera();

        setIsCameraActive(false);
        setIsCameraLoading(false);

    }, [releaseCamera]);

    // Start camera
    const startCamera = useCallback(async () => {

        if (streamRef.current || startingRef.current) {
            return;
        }

        startingRef.current = true;

        const requestId = ++requestIdRef.current;

        setIsCameraLoading(true);
        setCameraError(null);

        try {

            if (!navigator.mediaDevices?.getUserMedia) {

                throw new Error(
                    "Camera access is unavailable in this browser."
                );
            }

            const stream = await navigator.mediaDevices.getUserMedia({

                video: {
                    width: { ideal: 640 },
                    height: { ideal: 480 },
                    facingMode: "user",
                },

                audio: false,
            });

            // Handle cancelled or outdated camera requests
            if (requestId !== requestIdRef.current) {

                stream.getTracks().forEach((track) => track.stop());

                return;
            }

            streamRef.current = stream;

            if (!videoRef.current) {
                throw new Error("Video element is unavailable.");
            }

            videoRef.current.srcObject = stream;

            await videoRef.current.play();

            if (requestId !== requestIdRef.current) {
                return;
            }

            setIsCameraActive(true);

        } catch (error) {

            if (requestId !== requestIdRef.current) {
                return;
            }

            releaseCamera();

            setIsCameraActive(false);
            setIsCameraLoading(false);

            if (error.name === "NotAllowedError") {

                setCameraError(
                    "Camera permission denied. Please allow camera access."
                );

            } else if (error.name === "NotFoundError") {

                setCameraError(
                    "No camera was found on your device."
                );

            } else if (error.name === "NotReadableError") {

                setCameraError(
                    "Camera is unavailable or being used by another application."
                );

            } else {

                setCameraError(
                    error.message || "Unable to start camera."
                );
            }

        } finally {

            if (requestId === requestIdRef.current) {

                startingRef.current = false;
                setIsCameraLoading(false);
            }
        }

    }, [releaseCamera]);

    // Capture current webcam frame
    const captureFrame = useCallback(async () => {

        const video = videoRef.current;

        if (
            !streamRef.current ||
            !video ||
            video.readyState < 2 ||
            !video.videoWidth ||
            !video.videoHeight
        ) {
            return null;
        }

        if (!canvasRef.current) {
            canvasRef.current = document.createElement("canvas");
        }

        const canvas = canvasRef.current;

        const scale = Math.min(
            1,
            640 / video.videoWidth
        );

        canvas.width = Math.max(
            1,
            Math.round(video.videoWidth * scale)
        );

        canvas.height = Math.max(
            1,
            Math.round(video.videoHeight * scale)
        );

        const context = canvas.getContext("2d");

        if (!context) {
            return null;
        }

        context.drawImage(
            video,
            0,
            0,
            canvas.width,
            canvas.height
        );

        const width = canvas.width;
        const height = canvas.height;

        const blob = await new Promise((resolve) => {

            canvas.toBlob(
                resolve,
                "image/jpeg",
                0.85
            );

        });

        if (!blob) {
            return null;
        }

        return {
            blob,
            width,
            height,
        };

    }, []);

    // Automatically release camera on component unmount
    useEffect(() => {

        return () => {
            releaseCamera();
        };

    }, [releaseCamera]);

    return {

        videoRef,

        isCameraActive,
        isCameraLoading,
        cameraError,

        startCamera,
        stopCamera,
        captureFrame,
    };
};

export default useWebcam;