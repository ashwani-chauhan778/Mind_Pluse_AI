import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

import {
    Mail,
    LockKeyhole,
    ArrowRight,
    LoaderCircle,
    AlertCircle,
    CheckCircle2,
} from "lucide-react";

import AuthLayout from "../components/AuthLayout";
import AuthInput from "../components/AuthInput";
import useAuth from "../hooks/useAuth";
import { getApiError } from "../utils/apiError";

const Login = () => {

    const location = useLocation();

    const { login, authError } = useAuth();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [errors, setErrors] = useState({});
    const [serverError, setServerError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (event) => {

        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));

        setErrors((previous) => ({
            ...previous,
            [name]: "",
        }));

        setServerError("");
    };

    const validateForm = () => {

        const newErrors = {};

        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
        ) {
            newErrors.email = "Enter a valid email address";
        }

        if (!formData.password) {
            newErrors.password = "Password is required";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (event) => {

        event.preventDefault();

        if (loading || !validateForm()) {
            return;
        }

        setLoading(true);
        setServerError("");

        try {

            await login({
                email: formData.email.trim(),
                password: formData.password,
            });

            // PublicRoute automatically redirects to dashboard.

        } catch (error) {

            setServerError(getApiError(error));

        } finally {

            setLoading(false);
        }
    };

    return (
        <AuthLayout
            title="Welcome Back"
            subtitle="Sign in to continue your mental wellness journey."
        >

            {location.state?.message && (
                <div role="status" className="flex gap-3 p-4 mb-6 rounded-xl
                    bg-emerald-500/10 border border-emerald-500/20
                    text-emerald-400 text-sm">

                    <CheckCircle2 size={20} />

                    {location.state.message}

                </div>
            )}

            {(serverError || authError) && (
                <div role="alert" className="flex gap-3 p-4 mb-6 rounded-xl
                    bg-red-500/10 border border-red-500/20
                    text-red-400 text-sm">

                    <AlertCircle size={20} className="shrink-0" />

                    {serverError || authError}

                </div>
            )}

            <form
                onSubmit={handleSubmit}
                className="space-y-6"
                noValidate
            >

                <AuthInput
                    label="Email Address"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    icon={Mail}
                    error={errors.email}
                    autoComplete="email"
                    disabled={loading}
                />

                <AuthInput
                    label="Password"
                    name="password"
                    type="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    icon={LockKeyhole}
                    error={errors.password}
                    autoComplete="current-password"
                    disabled={loading}
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center
                        gap-3 py-3.5 rounded-xl font-semibold
                        bg-gradient-to-r from-cyan-500 to-blue-600
                        hover:from-cyan-400 hover:to-blue-500
                        transition disabled:opacity-60
                        disabled:cursor-not-allowed"
                >

                    {loading ? (
                        <>
                            <LoaderCircle
                                size={20}
                                className="animate-spin"
                            />
                            Signing in...
                        </>
                    ) : (
                        <>
                            Sign In
                            <ArrowRight size={20} />
                        </>
                    )}

                </button>

            </form>

            <p className="text-center text-slate-400 mt-8">

                Don't have an account?{" "}

                <Link
                    to="/signup"
                    className="text-cyan-400 font-semibold
                        hover:text-cyan-300"
                >
                    Create Account
                </Link>

            </p>

        </AuthLayout>
    );
};

export default Login;