const colorStyles = {
    cyan: "bg-cyan-500/10 text-cyan-400",
    purple: "bg-purple-500/10 text-purple-400",
    emerald: "bg-emerald-500/10 text-emerald-400",
    orange: "bg-orange-500/10 text-orange-400",
};

const StatCard = ({
    title,
    value,
    description,
    icon: Icon,
    color = "cyan",
}) => {

    return (
        <div className="bg-slate-900 border border-slate-800
            rounded-2xl p-5 hover:border-slate-700 transition">

            <div className="flex items-center justify-between mb-5">

                <p className="text-sm text-slate-400">
                    {title}
                </p>

                <div className={`p-3 rounded-xl
                    ${colorStyles[color] || colorStyles.cyan}`}>

                    <Icon size={23} />

                </div>

            </div>

            <h3 className="text-3xl font-bold text-white">
                {value}
            </h3>

            <p className="text-xs text-slate-500 mt-3">
                {description}
            </p>

        </div>
    );
};

export default StatCard;