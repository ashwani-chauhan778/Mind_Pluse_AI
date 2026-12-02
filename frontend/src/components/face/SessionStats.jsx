import {
    Activity,
    Timer,
    Zap,
    ScanFace,
    BrainCircuit,
    Camera,
} from "lucide-react";

const StatCard = ({
    icon: Icon,
    title,
    value,
    subtitle,
    color,
    background,
}) => {

    return (

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5 transition-colors hover:border-slate-700">

            <div className="flex items-center justify-between">

                <div className={`rounded-xl p-3 ${background}`}>

                    <Icon
                        size={22}
                        className={color}
                    />

                </div>

            </div>

            <p className="mt-4 text-sm font-medium text-slate-400">

                {title}

            </p>

            <h3 className={`mt-2 text-2xl font-bold ${color}`}>

                {value}

            </h3>

            <p className="mt-2 text-xs text-slate-500">

                {subtitle}

            </p>

        </div>
    );
};


const formatDuration = (seconds) => {

    const totalSeconds = Math.max(
        0,
        Math.floor(Number(seconds) || 0)
    );

    const hours = Math.floor(totalSeconds / 3600);

    const minutes = Math.floor(
        (totalSeconds % 3600) / 60
    );

    const remainingSeconds = totalSeconds % 60;

    return [

        hours,
        minutes,
        remainingSeconds,

    ].map((value) => String(value).padStart(2, "0"))
        .join(":");
};


const SessionStats = ({

    predictionCount = 0,
    sessionDuration = 0,

    result,

    isAnalyzing,
    isProcessing,
    isCameraActive,

}) => {

    const predictionRate = sessionDuration > 0

        ? (predictionCount / sessionDuration).toFixed(2)

        : "—";


    const processingLatency = result?.processing_time_ms != null

        ? `${Number(result.processing_time_ms).toFixed(1)} ms`

        : "—";


    const aiStatus = isProcessing

        ? "Processing"

        : isAnalyzing

            ? "Active"

            : "Inactive";


    const stats = [

        {
            icon: ScanFace,
            title: "Total Predictions",
            value: predictionCount,
            subtitle: "Successfully analyzed frames",
            color: "text-cyan-400",
            background: "bg-cyan-500/10",
        },

        {
            icon: Timer,
            title: "Session Duration",
            value: formatDuration(sessionDuration),
            subtitle: "Current or last analysis session",
            color: "text-purple-400",
            background: "bg-purple-500/10",
        },

        {
            icon: Zap,
            title: "Processing Latency",
            value: processingLatency,
            subtitle: "Latest backend processing time",
            color: "text-yellow-400",
            background: "bg-yellow-500/10",
        },

        {
            icon: Activity,
            title: "Prediction Rate",
            value: predictionRate === "—"
                ? "—"
                : `${predictionRate}/s`,
            subtitle: "Average successful predictions/sec",
            color: "text-green-400",
            background: "bg-green-500/10",
        },

        {
            icon: BrainCircuit,
            title: "AI Status",
            value: aiStatus,
            subtitle: "Inference engine status",
            color: isAnalyzing
                ? "text-green-400"
                : "text-slate-400",
            background: isAnalyzing
                ? "bg-green-500/10"
                : "bg-slate-500/10",
        },

        {
            icon: Camera,
            title: "Camera Status",
            value: isCameraActive
                ? "Online"
                : "Offline",
            subtitle: "Webcam connection status",
            color: isCameraActive
                ? "text-cyan-400"
                : "text-slate-400",
            background: isCameraActive
                ? "bg-cyan-500/10"
                : "bg-slate-500/10",
        },

    ];


    return (

        <section className="space-y-4">

            <div className="flex items-center gap-3">

                <Activity
                    size={22}
                    className="text-cyan-400"
                />

                <h2 className="text-xl font-semibold text-white">

                    Session Statistics

                </h2>

            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">

                {stats.map((stat) => (

                    <StatCard
                        key={stat.title}
                        {...stat}
                    />

                ))}

            </div>

        </section>
    );
};

export default SessionStats;