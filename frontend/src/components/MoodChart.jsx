import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
} from "recharts";

import { ChartNoAxesCombined } from "lucide-react";

import EmptyState from "./EmptyState";

const MoodChart = ({ data = [] }) => {

    return (
        <div className="bg-slate-900 border border-slate-800
            rounded-2xl p-6">

            <div className="mb-6">

                <h2 className="text-xl font-semibold">
                    Weekly Mood Overview
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                    Track your self-reported mood over time.
                </p>

            </div>

            {data.length === 0 ? (

                <EmptyState
                    icon={ChartNoAxesCombined}
                    title="No mood entries yet"
                    description="Start recording your daily mood to visualize your emotional patterns."
                />

            ) : (

                <div className="h-72">

                    <ResponsiveContainer width="100%" height="100%">

                        <AreaChart data={data}>

                            <defs>

                                <linearGradient
                                    id="moodGradient"
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                >

                                    <stop
                                        offset="5%"
                                        stopColor="#22d3ee"
                                        stopOpacity={0.35}
                                    />

                                    <stop
                                        offset="95%"
                                        stopColor="#22d3ee"
                                        stopOpacity={0}
                                    />

                                </linearGradient>

                            </defs>

                            <CartesianGrid
                                stroke="#1e293b"
                                strokeDasharray="3 3"
                            />

                            <XAxis
                                dataKey="day"
                                stroke="#64748b"
                            />

                            <YAxis
                                domain={[1, 5]}
                                ticks={[1, 2, 3, 4, 5]}
                                stroke="#64748b"
                            />

                            <Tooltip
                                contentStyle={{
                                    backgroundColor: "#0f172a",
                                    border: "1px solid #334155",
                                    borderRadius: "12px",
                                    color: "#ffffff",
                                }}
                            />

                            <Area
                                type="monotone"
                                dataKey="mood"
                                stroke="#22d3ee"
                                strokeWidth={3}
                                fill="url(#moodGradient)"
                            />

                        </AreaChart>

                    </ResponsiveContainer>

                </div>

            )}

        </div>
    );
};

export default MoodChart;