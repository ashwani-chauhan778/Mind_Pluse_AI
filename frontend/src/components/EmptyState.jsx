import { Inbox } from "lucide-react";

const EmptyState = ({
    icon: Icon = Inbox,
    title = "No data available",
    description = "Your activity will appear here.",
}) => {

    return (
        <div className="flex flex-col items-center
            justify-center text-center py-12 px-6">

            <div className="w-16 h-16 rounded-2xl
                bg-slate-800 flex items-center
                justify-center mb-5">

                <Icon size={30} className="text-slate-400" />

            </div>

            <h3 className="text-lg font-semibold text-white mb-2">
                {title}
            </h3>

            <p className="text-sm text-slate-500 max-w-sm">
                {description}
            </p>

        </div>
    );
};

export default EmptyState;