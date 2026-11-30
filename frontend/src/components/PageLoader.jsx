import { LoaderCircle } from "lucide-react";

const PageLoader = () => {
    return (
        <div className="min-h-[60vh] flex flex-col
            items-center justify-center gap-4">

            <LoaderCircle
                size={42}
                className="animate-spin text-cyan-400"
            />

            <p className="text-slate-400 text-sm">
                Loading your workspace...
            </p>

        </div>
    );
};

export default PageLoader;