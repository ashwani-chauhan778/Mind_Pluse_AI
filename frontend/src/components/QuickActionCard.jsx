import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const QuickActionCard = ({
    title,
    description,
    icon: Icon,
    path,
    color = "text-cyan-400",
}) => {

    return (
        <Link
            to={path}
            className="group block bg-slate-900
                border border-slate-800 rounded-2xl p-6
                hover:border-cyan-500/40
                hover:-translate-y-1 transition-all duration-300"
        >

            <div className="flex items-center justify-between mb-5">

                <div className={`p-3 rounded-xl bg-slate-800 ${color}`}>

                    <Icon size={27} />

                </div>

                <ArrowUpRight
                    size={20}
                    className="text-slate-600
                        group-hover:text-cyan-400 transition"
                />

            </div>

            <h3 className="font-semibold text-lg text-white mb-2">
                {title}
            </h3>

            <p className="text-sm text-slate-400 leading-relaxed">
                {description}
            </p>

        </Link>
    );
};

export default QuickActionCard;