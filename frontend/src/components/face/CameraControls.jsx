import {
    Camera,
    CameraOff,
    Play,
    Square,
    LoaderCircle,
} from "lucide-react";

const CameraControls = ({

    isCameraActive,
    isCameraLoading,
    isAnalyzing,
    startCamera,
    stopCamera,
    startAnalysis,
    stopAnalysis,

}) => {

    return (

        <div className="space-y-4">

            {/* Camera Controls */}

            <div className="grid grid-cols-2 gap-3">

                <button
                    type="button"
                    onClick={startCamera}
                    disabled={isCameraActive || isCameraLoading}
                    className="flex items-center justify-center gap-2 rounded-xl bg-cyan-600 px-4 py-3 font-medium text-white transition-colors hover:bg-cyan-500 disabled:cursor-not-allowed disabled:opacity-40"
                >

                    {isCameraLoading ? (

                        <LoaderCircle
                            size={18}
                            className="animate-spin"
                        />

                    ) : (

                        <Camera size={18} />

                    )}

                    {isCameraLoading
                        ? "Starting..."
                        : "Start Camera"}

                </button>

                <button
                    type="button"
                    onClick={stopCamera}
                    disabled={!isCameraActive && !isCameraLoading}
                    className="flex items-center justify-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 font-medium text-red-400 transition-colors hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-40"
                >

                    <CameraOff size={18} />

                    Stop Camera

                </button>

            </div>

            {/* Analysis Controls */}

            <div className="grid grid-cols-2 gap-3">

                <button
                    type="button"
                    onClick={startAnalysis}
                    disabled={!isCameraActive || isAnalyzing}
                    className="flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-4 py-3 font-medium text-white transition-colors hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-40"
                >

                    <Play size={18} />

                    Start Analysis

                </button>

                <button
                    type="button"
                    onClick={stopAnalysis}
                    disabled={!isAnalyzing}
                    className="flex items-center justify-center gap-2 rounded-xl border border-orange-500/30 bg-orange-500/10 px-4 py-3 font-medium text-orange-400 transition-colors hover:bg-orange-500/20 disabled:cursor-not-allowed disabled:opacity-40"
                >

                    <Square size={18} />

                    Stop Analysis

                </button>

            </div>

            {/* Status Indicator */}

            <div
                role="status"
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-800 bg-slate-950/50 p-3"
            >

                <span
                    className={`h-2.5 w-2.5 rounded-full ${
                        isAnalyzing
                            ? "animate-pulse bg-green-400"
                            : isCameraActive
                                ? "bg-cyan-400"
                                : "bg-slate-500"
                    }`}
                />

                <span className="text-sm text-slate-300">

                    {isAnalyzing
                        ? "AI Analysis Active"
                        : isCameraActive
                            ? "Camera Ready"
                            : "Camera Offline"}

                </span>

            </div>

        </div>
    );
};

export default CameraControls;