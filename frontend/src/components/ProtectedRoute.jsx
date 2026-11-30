import {
    Navigate,
    useLocation,
} from "react-router-dom";

import { LoaderCircle } from "lucide-react";

import useAuth from "../hooks/useAuth";


const ProtectedRoute = ({ children }) => {

    const {
        isAuthenticated,
        loading,
    } = useAuth();

    const location = useLocation();


    if (loading) {

        return (

            <div className="min-h-screen bg-slate-950 flex items-center justify-center">

                <div className="flex flex-col items-center gap-4">

                    <LoaderCircle
                        size={42}
                        className="animate-spin text-cyan-400"
                    />

                    <p className="text-slate-400">
                        Verifying your session...
                    </p>

                </div>

            </div>
        );
    }


    if (!isAuthenticated) {

        return (

            <Navigate
                to="/login"
                state={{ from: location }}
                replace
            />
        );
    }


    return children;
};

export default ProtectedRoute;