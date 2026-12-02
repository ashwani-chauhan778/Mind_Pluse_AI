import { getEmotionConfig } from "../../constants/emotionConfig";

const EmotionBar = ({
    emotion,
    score,
    isDominant = false,
}) => {

    const config = getEmotionConfig(emotion);

    const safeScore = Math.min(
        100,
        Math.max(0, Number(score) || 0)
    );

    return (

        <div
            className={`rounded-xl border p-3 transition-colors ${
                isDominant
                    ? `${config.bgClass} ${config.borderClass}`
                    : "border-transparent"
            }`}
        >

            {/* Expression Information */}

            <div className="mb-3 flex items-center justify-between">

                <div className="flex items-center gap-3">

                    <span className="text-xl">
                        {config.emoji}
                    </span>

                    <span className={`text-sm font-medium ${
                        isDominant
                            ? config.textClass
                            : "text-slate-300"
                    }`}>
                        {config.label}
                    </span>

                    {isDominant && (

                        <span className={`rounded-full px-2 py-1 text-[10px] font-semibold ${config.bgClass} ${config.textClass}`}>

                            DOMINANT

                        </span>

                    )}

                </div>

                <span className={`text-sm font-semibold ${config.textClass}`}>

                    {safeScore.toFixed(1)}%

                </span>

            </div>

            {/* Progress Bar */}

            <div
                role="progressbar"
                aria-label={`${config.label} model score`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={safeScore}
                className="h-2.5 overflow-hidden rounded-full bg-slate-800"
            >

                <div
                    className="h-full rounded-full transition-all duration-100"
                    style={{
                        width: `${safeScore}%`,
                        backgroundColor: config.color,
                    }}
                />

            </div>

        </div>
    );
};

export default EmotionBar;