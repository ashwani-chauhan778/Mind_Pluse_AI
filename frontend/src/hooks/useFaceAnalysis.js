import { useState, useRef, useCallback, useEffect } from "react";
import faceService from "../services/faceService";

const ANALYSIS_DELAY = 500;

const useFaceAnalysis = (captureFrame) => {

    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);

    const [result, setResult] = useState(null);
    const [analysisError, setAnalysisError] = useState(null);

    const [predictionCount, setPredictionCount] = useState(0);
    const [sessionDuration, setSessionDuration] = useState(0);

    const [frameDimensions, setFrameDimensions] = useState(null);

    const runningRef = useRef(false);
    const timeoutRef = useRef(null);
    const controllerRef = useRef(null);
    const sessionIdRef = useRef(0);
    const sessionStartRef = useRef(null);

    // Release analysis resources
    const releaseAnalysis = useCallback(() => {

        runningRef.current = false;

        sessionIdRef.current += 1;

        if (timeoutRef.current !== null) {

            clearTimeout(timeoutRef.current);

            timeoutRef.current = null;
        }

        if (controllerRef.current) {

            controllerRef.current.abort();

            controllerRef.current = null;
        }

    }, []);

    // Stop automated analysis
    const stopAnalysis = useCallback(() => {

        releaseAnalysis();

        setIsAnalyzing(false);
        setIsProcessing(false);

        setResult(null);
        setFrameDimensions(null);

    }, [releaseAnalysis]);

    // Start automated analysis
    const startAnalysis = useCallback(() => {

        if (runningRef.current) {
            return;
        }

        runningRef.current = true;

        const sessionId = ++sessionIdRef.current;

        sessionStartRef.current = Date.now();

        setIsAnalyzing(true);
        setAnalysisError(null);
        setResult(null);
        setFrameDimensions(null);
        setPredictionCount(0);
        setSessionDuration(0);

        const isCurrentSession = () => {

            return (
                runningRef.current &&
                sessionId === sessionIdRef.current
            );
        };

        const analyzeNextFrame = async () => {

            if (!isCurrentSession()) {
                return;
            }

            let controller = null;

            try {

                const frame = await captureFrame();

                if (!isCurrentSession()) {
                    return;
                }

                if (!frame) {

                    setResult(null);
                    setFrameDimensions(null);

                    setAnalysisError(
                        "Waiting for a valid camera frame..."
                    );

                    return;
                }

                controller = new AbortController();

                controllerRef.current = controller;

                setIsProcessing(true);

                const response = await faceService.analyzeFace(
                    frame.blob,
                    controller.signal
                );

                if (!isCurrentSession()) {
                    return;
                }

                setResult(response);

                setFrameDimensions({
                    width: frame.width,
                    height: frame.height,
                });

                setPredictionCount((previous) => previous + 1);

                setAnalysisError(null);

            } catch (error) {

                if (
                    !isCurrentSession() ||
                    error.code === "ERR_CANCELED" ||
                    error.name === "AbortError"
                ) {
                    return;
                }

                const detail = error.response?.data?.detail;

                const errorCode = detail?.code;

                const status = error.response?.status;

                setResult(null);
                setFrameDimensions(null);

                if (errorCode === "NO_FACE_DETECTED") {

                    setAnalysisError(
                        "No face detected. Please look towards the camera."
                    );

                } else if (
                    errorCode === "MULTIPLE_FACES_DETECTED"
                ) {

                    setAnalysisError(
                        "Multiple faces detected. Only one person should be visible."
                    );

                } else if (status === 401 || status === 403) {

                    setAnalysisError(
                        "Authentication failed. Please log in again."
                    );

                    stopAnalysis();

                } else {

                    setAnalysisError(
                        detail?.message ||
                        (typeof detail === "string" ? detail : null) ||
                        error.message ||
                        "Unable to analyze facial expression."
                    );

                    stopAnalysis();
                }

            } finally {

                if (isCurrentSession()) {

                    if (controllerRef.current === controller) {

                        controllerRef.current = null;
                    }

                    setIsProcessing(false);

                    timeoutRef.current = setTimeout(
                        analyzeNextFrame,
                        ANALYSIS_DELAY
                    );
                }
            }
        };

        analyzeNextFrame();

    }, [captureFrame, stopAnalysis]);

    // Update session duration
    useEffect(() => {

        if (!isAnalyzing) {
            return;
        }

        const timer = setInterval(() => {

            const elapsed = Math.floor(
                (Date.now() - sessionStartRef.current) / 1000
            );

            setSessionDuration(elapsed);

        }, 1000);

        return () => clearInterval(timer);

    }, [isAnalyzing]);

    // Cleanup when component unmounts
    useEffect(() => {

        return () => {

            releaseAnalysis();
        };

    }, [releaseAnalysis]);

    return {

        isAnalyzing,
        isProcessing,

        result,
        analysisError,

        predictionCount,
        sessionDuration,
        frameDimensions,

        startAnalysis,
        stopAnalysis,
    };
};

export default useFaceAnalysis;