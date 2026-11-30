import { Navigate } from "react-router-dom";

import { LoaderCircle } from "lucide-react";

import useAuth from "../hooks/useAuth";


const PublicRoute = ({ children }) => {

    const {
        isAuthenticated,
        loading,
    } = useAuth();


    if (loading) {

        return (

            <div className="min-h-screen bg-slate-950 flex items-center justify-center">

                <LoaderCircle
                    size={40}
                    className="animate-spin text-cyan-400"
                />

            </div>
        );
    }


    if (isAuthenticated) {

        return (
            <Navigate to="/dashboard" replace />
        );
    }


    return children;
};

export default PublicRoute;