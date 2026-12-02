import { useEffect, useRef, useState } from "react";

import {
    Camera,
    ScanFace,
    LoaderCircle,
    Video,
    ShieldCheck,
    AlertCircle,
} from "lucide-react";

import { getEmotionConfig } from "../../constants/emotionConfig";

import CameraControls from "./CameraControls";

const WebcamPanel = ({

    videoRef,

    isCameraActive,
    isCameraLoading,
    isAnalyzing,
    isProcessing,

    cameraError,
    analysisError,

    result,
    frameDimensions,

    startCamera,
    stopCamera,
    startAnalysis,
    stopAnalysis,

}) => {

    const containerRef = useRef(null);

    const [displaySize, setDisplaySize] = useState({
        width: 0,
        height: 0,
    });

    // Observe responsive video container dimensions
    useEffect(() => {

        const container = containerRef.current;

        if (!container) {
            return;
        }

        const updateSize = () => {

            setDisplaySize({
                width: container.clientWidth,
                height: container.clientHeight,
            });
        };

        updateSize();

        const observer = new ResizeObserver(updateSize);

        observer.observe(container);

        return () => observer.disconnect();

    }, []);

    // Calculate bounding box position
    const calculateBoundingBox = () => {

        if (
            !isCameraActive ||
            !isAnalyzing ||
            !result?.bounding_box ||
            !frameDimensions?.width ||
            !frameDimensions?.height ||
            !displaySize.width ||
            !displaySize.height
        ) {
            return null;
        }

        const box = result.bounding_box;

        const frameWidth = frameDimensions.width;
        const frameHeight = frameDimensions.height;

        const scale = Math.min(

            displaySize.width / frameWidth,

            displaySize.height / frameHeight

        );

        const renderedWidth = frameWidth * scale;
        const renderedHeight = frameHeight * scale;

        const offsetX = (
            displaySize.width - renderedWidth
        ) / 2;

        const offsetY = (
            displaySize.height - renderedHeight
        ) / 2;

        return {

            left: offsetX + box.x * scale,

            top: offsetY + box.y * scale,

            width: box.width * scale,

            height: box.height * scale,

        };
    };

    const boundingBox = calculateBoundingBox();

    const emotion = getEmotionConfig(
        result?.dominant_emotion
    );

    return (

        <section className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">

            {/* Panel Header */}

            <div className="flex items-center justify-between border-b border-slate-800 p-5">

                <div className="flex items-center gap-3">

                    <div className="rounded-xl bg-cyan-500/10 p-3">

                        <Video
                            size={22}
                            className="text-cyan-400"
                        />

                    </div>

                    <div>

                        <h2 className="text-lg font-semibold text-white">
                            Live Camera
                        </h2>

                        <p className="text-sm text-slate-400">
                            AI-powered facial expression tracking
                        </p>

                    </div>

                </div>

                <div className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium ${
                    isCameraActive
                        ? "bg-green-500/10 text-green-400"
                        : "bg-slate-800 text-slate-400"
                }`}>

                    <span className={`h-2 w-2 rounded-full ${
                        isCameraActive
                            ? "animate-pulse bg-green-400"
                            : "bg-slate-500"
                    }`} />

                    {isCameraActive ? "LIVE" : "OFFLINE"}

                </div>

            </div>

            <div className="space-y-5 p-5">

                {/* Webcam Container */}

                <div
                    ref={containerRef}
                    className="relative aspect-video w-full overflow-hidden rounded-xl bg-slate-950"
                >

                    {/* Video remains mounted */}

                    <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        muted
                        className="absolute inset-0 h-full w-full object-contain"
                    />

                    {/* Camera Offline State */}

                    {!isCameraActive && !isCameraLoading && (

                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950">

                            <div className="mb-4 rounded-full bg-slate-800 p-5">

                                <Camera
                                    size={40}
                                    className="text-slate-500"
                                />

                            </div>

                            <h3 className="text-lg font-medium text-white">
                                Camera is Offline
                            </h3>

                            <p className="mt-2 px-4 text-center text-sm text-slate-500">
                                Start your camera to begin
                                facial expression analysis.
                            </p>

                        </div>

                    )}

                    {/* Camera Loading */}

                    {isCameraLoading && (

                        <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/90">

                            <LoaderCircle
                                size={40}
                                className="animate-spin text-cyan-400"
                            />

                            <p className="mt-4 text-slate-300">
                                Initializing camera...
                            </p>

                        </div>

                    )}

                    {/* Live Face Bounding Box */}

                    {boundingBox && (

                        <div
                            className="pointer-events-none absolute border-2"
                            style={{
                                ...boundingBox,
                                borderColor: emotion.color,
                            }}
                        >

                            {/* Expression Label */}

                            <div
                                className="absolute left-0 top-0 whitespace-nowrap px-3 py-1 text-xs font-semibold text-white"
                                style={{
                                    backgroundColor: emotion.color,
                                }}
                            >

                                {emotion.emoji}{" "}

                                {emotion.label}{" "}

                                {result.confidence.toFixed(1)}%

                            </div>

                            {/* Top Left Corner */}

                            <div
                                className="absolute -left-0.5 -top-0.5 h-5 w-5 border-l-4 border-t-4"
                                style={{
                                    borderColor: emotion.color,
                                }}
                            />

                            {/* Top Right Corner */}

                            <div
                                className="absolute -right-0.5 -top-0.5 h-5 w-5 border-r-4 border-t-4"
                                style={{
                                    borderColor: emotion.color,
                                }}
                            />

                            {/* Bottom Left Corner */}

                            <div
                                className="absolute -bottom-0.5 -left-0.5 h-5 w-5 border-b-4 border-l-4"
                                style={{
                                    borderColor: emotion.color,
                                }}
                            />

                            {/* Bottom Right Corner */}

                            <div
                                className="absolute -bottom-0.5 -right-0.5 h-5 w-5 border-b-4 border-r-4"
                                style={{
                                    borderColor: emotion.color,
                                }}
                            />

                        </div>

                    )}

                    {/* AI Analysis Indicator */}

                    {isAnalyzing && (

                        <div className="absolute left-3 top-3 flex items-center gap-2 rounded-lg bg-black/70 px-3 py-2 text-xs text-white">

                            {isProcessing ? (

                                <LoaderCircle
                                    size={15}
                                    className="animate-spin text-cyan-400"
                                />

                            ) : (

                                <ScanFace
                                    size={15}
                                    className="text-green-400"
                                />

                            )}

                            {isProcessing
                                ? "Processing..."
                                : "AI Analysis Active"}

                        </div>

                    )}

                    {/* Inference Latency */}

                    {isAnalyzing && result && (

                        <div className="absolute bottom-3 right-3 rounded-lg bg-black/70 px-3 py-2 text-xs text-green-400">

                            {result.processing_time_ms.toFixed(1)} ms

                        </div>

                    )}

                </div>

                {/* Camera Error */}

                {cameraError && (

                    <div className="flex items-start gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">

                        <AlertCircle
                            size={18}
                            className="shrink-0"
                        />

                        <span>{cameraError}</span>

                    </div>

                )}

                {/* Analysis Error */}

                {analysisError && (

                    <div className="flex items-start gap-3 rounded-xl border border-yellow-500/20 bg-yellow-500/10 p-3 text-sm text-yellow-400">

                        <AlertCircle
                            size={18}
                            className="shrink-0"
                        />

                        <span>{analysisError}</span>

                    </div>

                )}

                {/* Camera Controls */}

                <CameraControls

                    isCameraActive={isCameraActive}

                    isCameraLoading={isCameraLoading}

                    isAnalyzing={isAnalyzing}

                    startCamera={startCamera}

                    stopCamera={stopCamera}

                    startAnalysis={startAnalysis}

                    stopAnalysis={stopAnalysis}

                />

                {/* Privacy Notice */}

                <div className="flex items-start gap-3 rounded-xl border border-cyan-500/10 bg-cyan-500/5 p-4">

                    <ShieldCheck
                        size={20}
                        className="shrink-0 text-cyan-400"
                    />

                    <div>

                        <h4 className="text-sm font-medium text-cyan-400">
                            Privacy Protected
                        </h4>

                        <p className="mt-1 text-xs leading-relaxed text-slate-400">
                            Camera frames are sent to the backend
                            only while analysis is active.
                            Raw images are not permanently stored
                            by this feature.
                        </p>

                    </div>

                </div>

            </div>

        </section>
    );
};

export default WebcamPanel;