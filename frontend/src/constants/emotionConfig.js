export const EMOTION_CONFIG = {

    happy: {
        label: "Happy",
        emoji: "😊",
        color: "#22c55e",
        textClass: "text-green-400",
        bgClass: "bg-green-500/10",
        borderClass: "border-green-500/30",
    },

    sad: {
        label: "Sad",
        emoji: "😢",
        color: "#3b82f6",
        textClass: "text-blue-400",
        bgClass: "bg-blue-500/10",
        borderClass: "border-blue-500/30",
    },

    angry: {
        label: "Angry",
        emoji: "😠",
        color: "#ef4444",
        textClass: "text-red-400",
        bgClass: "bg-red-500/10",
        borderClass: "border-red-500/30",
    },

    fear: {
        label: "Fear",
        emoji: "😨",
        color: "#a855f7",
        textClass: "text-purple-400",
        bgClass: "bg-purple-500/10",
        borderClass: "border-purple-500/30",
    },

    surprise: {
        label: "Surprise",
        emoji: "😲",
        color: "#eab308",
        textClass: "text-yellow-400",
        bgClass: "bg-yellow-500/10",
        borderClass: "border-yellow-500/30",
    },

    disgust: {
        label: "Disgust",
        emoji: "😖",
        color: "#f97316",
        textClass: "text-orange-400",
        bgClass: "bg-orange-500/10",
        borderClass: "border-orange-500/30",
    },

    neutral: {
        label: "Neutral",
        emoji: "😐",
        color: "#94a3b8",
        textClass: "text-slate-400",
        bgClass: "bg-slate-500/10",
        borderClass: "border-slate-500/30",
    },
};

export const getEmotionConfig = (emotion) => {

    return EMOTION_CONFIG[emotion?.toLowerCase()]
        || EMOTION_CONFIG.neutral;
};