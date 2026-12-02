import {
    BrainCircuit,
    ScanFace,
    Activity,
    LoaderCircle,
    Info,
    Clock,
} from "lucide-react";

import EmotionBar from "./EmotionBar";

import { getEmotionConfig } from "../../constants/emotionConfig";

const EmotionResult = ({
    result,
    isAnalyzing,
    isProcessing,
}) => {

    const dominantEmotion = result?.dominant_emotion;

    const config = getEmotionConfig(dominantEmotion);

    const emotionScores = Object.entries(
        result?.emotion_scores || {}
    ).sort((a, b) => b[1] - a[1]);

    return (

        <section className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">

            {/* Panel Header */}

            <div className="flex items-center justify-between border-b border-slate-800 p-5">

                <div className="flex items-center gap-3">

                    <div className="rounded-xl bg-purple-500/10 p-3">

                        <BrainCircuit
                            size={22}
                            className="text-purple-400"
                        />

                    </div>

                    <div>

                        <h2 className="text-lg font-semibold text-white">

                            AI Prediction

                        </h2>

                        <p className="text-sm text-slate-400">

                            Facial expression classification

                        </p>

                    </div>

                </div>

                {isAnalyzing && (

                    <div className="flex items-center gap-2 rounded-full bg-green-500/10 px-3 py-1.5 text-xs text-green-400">

                        <Activity
                            size={14}
                            className="animate-pulse"
                        />

                        ACTIVE

                    </div>

                )}

            </div>

            <div className="space-y-5 p-5">

                {result ? (

                    <>

                        {/* Dominant Expression Card */}

                        <div className={`rounded-2xl border p-6 text-center ${config.bgClass} ${config.borderClass}`}>

                            <p className="text-xs font-medium uppercase tracking-widest text-slate-400">

                                Dominant Expression

                            </p>

                            <div className="my-5 text-7xl">

                                {config.emoji}

                            </div>

                            <h3 className={`text-4xl font-bold ${config.textClass}`}>

                                {config.label}

                            </h3>

                            <div className="mt-4">

                                <span className={`text-3xl font-bold ${config.textClass}`}>

                                    {Number(result.confidence).toFixed(1)}%

                                </span>

                                <p className="mt-1 text-sm text-slate-400">

                                    Model Score

                                </p>

                            </div>

                            <div className="mt-5 flex items-center justify-center gap-2 text-xs text-slate-400">

                                <Clock size={14} />

                                {Number(result.processing_time_ms).toFixed(1)} ms processing time

                            </div>

                        </div>

                        {/* Expression Distribution */}

                        <div>

                            <div className="mb-3 flex items-center justify-between">

                                <h3 className="font-semibold text-white">

                                    Expression Distribution

                                </h3>

                                <span className="text-xs text-slate-500">

                                    {emotionScores.length} Classes

                                </span>

                            </div>

                            <div className="space-y-1">

                                {emotionScores.map(
                                    ([emotion, score]) => (

                                        <EmotionBar
                                            key={emotion}
                                            emotion={emotion}
                                            score={score}
                                            isDominant={
                                                emotion === dominantEmotion
                                            }
                                        />

                                    )
                                )}

                            </div>

                        </div>

                        {/* Model Information */}

                        <div className="rounded-xl border border-slate-800 bg-slate-950/50 p-4">

                            <div className="flex items-center gap-2">

                                <BrainCircuit
                                    size={16}
                                    className="text-purple-400"
                                />

                                <span className="text-sm font-medium text-white">

                                    AI Model

                                </span>

                            </div>

                            <p className="mt-2 text-sm text-slate-400">

                                {result.model || "DeepFace Emotion CNN"}

                            </p>

                        </div>

                    </>

                ) : (

                    /* Empty Prediction State */

                    <div className="flex min-h-80 flex-col items-center justify-center rounded-xl border border-dashed border-slate-700 bg-slate-950/50 p-8 text-center">

                        <div className="mb-5 rounded-full bg-purple-500/10 p-6">

                            {isProcessing ? (

                                <LoaderCircle
                                    size={44}
                                    className="animate-spin text-purple-400"
                                />

                            ) : (

                                <ScanFace
                                    size={44}
                                    className="text-purple-400"
                                />

                            )}

                        </div>

                        <h3 className="text-lg font-semibold text-white">

                            {isProcessing
                                ? "Analyzing Expression..."
                                : isAnalyzing
                                    ? "Waiting for Face Detection"
                                    : "Ready for Analysis"}

                        </h3>

                        <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-400">

                            {isAnalyzing
                                ? "Position your face clearly in front of the camera."
                                : "Start your camera and activate AI analysis to view facial expression predictions."}

                        </p>

                    </div>

                )}

                {/* Disclaimer */}

                <div className="flex items-start gap-3 rounded-xl border border-yellow-500/10 bg-yellow-500/5 p-4">

                    <Info
                        size={18}
                        className="shrink-0 text-yellow-400"
                    />

                    <div>

                        <h4 className="text-sm font-medium text-yellow-400">

                            Understanding Your Results

                        </h4>

                        <p className="mt-2 text-xs leading-relaxed text-slate-400">

                            These scores represent AI-estimated facial
                            expression categories. They do not establish
                            your actual emotional state or diagnose
                            mental health conditions.

                        </p>

                    </div>

                </div>

            </div>

        </section>
    );
};

export default EmotionResult;