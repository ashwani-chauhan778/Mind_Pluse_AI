import {
    ScanFace,
    ShieldCheck,
    BrainCircuit,
} from "lucide-react";

import useWebcam from "../hooks/useWebcam";

import useFaceAnalysis from "../hooks/useFaceAnalysis";

import WebcamPanel from "../components/face/WebcamPanel";

import EmotionResult from "../components/face/EmotionResult";

import SessionStats from "../components/face/SessionStats";


const FaceEmotion = () => {

    // Webcam management

    const {

        videoRef,

        isCameraActive,
        isCameraLoading,
        cameraError,

        startCamera,
        stopCamera,
        captureFrame,

    } = useWebcam();


    // AI inference management

    const {

        isAnalyzing,
        isProcessing,

        result,
        analysisError,

        predictionCount,
        sessionDuration,
        frameDimensions,

        startAnalysis,
        stopAnalysis,

    } = useFaceAnalysis(captureFrame);


    // Stop camera and AI analysis together

    const handleStopCamera = () => {

        stopAnalysis();

        stopCamera();
    };


    return (

        <div className="space-y-8">

            {/* Page Header */}

            <section className="relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-r from-slate-900 via-slate-900 to-purple-950/40 p-6 md:p-8">

                <div className="flex flex-wrap items-center justify-between gap-5">

                    <div className="flex items-start gap-4">

                        <div className="rounded-2xl bg-cyan-500/10 p-4">

                            <ScanFace
                                size={32}
                                className="text-cyan-400"
                            />

                        </div>

                        <div>

                            <h1 className="text-2xl font-bold text-white md:text-3xl">

                                Facial Expression Analysis

                            </h1>

                            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400 md:text-base">

                                Explore AI-estimated facial expressions
                                using real-time computer vision and
                                deep learning technology.

                            </p>

                        </div>

                    </div>

                    <div className="flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/10 px-4 py-2 text-sm text-purple-400">

                        <BrainCircuit size={18} />

                        Deep Learning Powered

                    </div>

                </div>

            </section>


            {/* Session Statistics */}

            <SessionStats

                predictionCount={predictionCount}

                sessionDuration={sessionDuration}

                result={result}

                isAnalyzing={isAnalyzing}

                isProcessing={isProcessing}

                isCameraActive={isCameraActive}

            />


            {/* Main Analysis Dashboard */}

            <div className="grid items-start gap-6 xl:grid-cols-2">

                <WebcamPanel

                    videoRef={videoRef}

                    isCameraActive={isCameraActive}

                    isCameraLoading={isCameraLoading}

                    isAnalyzing={isAnalyzing}

                    isProcessing={isProcessing}

                    cameraError={cameraError}

                    analysisError={analysisError}

                    result={result}

                    frameDimensions={frameDimensions}

                    startCamera={startCamera}

                    stopCamera={handleStopCamera}

                    startAnalysis={startAnalysis}

                    stopAnalysis={stopAnalysis}

                />


                <EmotionResult

                    result={result}

                    isAnalyzing={isAnalyzing}

                    isProcessing={isProcessing}

                />

            </div>


            {/* Responsible AI Notice */}

            <section className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

                <div className="flex items-start gap-4">

                    <div className="rounded-xl bg-green-500/10 p-3">

                        <ShieldCheck
                            size={24}
                            className="text-green-400"
                        />

                    </div>

                    <div>

                        <h3 className="font-semibold text-white">

                            Responsible AI & Privacy

                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-slate-400">

                            MindPulse AI analyzes visible facial
                            expressions for educational and wellness
                            awareness purposes. Facial expressions
                            alone cannot reliably determine a person's
                            actual emotions or mental health condition.

                            This feature is not a substitute for
                            professional medical or psychological advice.

                            Camera frames are processed only when
                            analysis is enabled and are not permanently
                            stored by this feature.

                        </p>

                    </div>

                </div>

            </section>

        </div>
    );
};

export default FaceEmotion;