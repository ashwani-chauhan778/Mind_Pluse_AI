import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
    UserRound,
    Mail,
    LockKeyhole,
    LoaderCircle,
    ArrowRight,
    AlertCircle,
} from "lucide-react";

import AuthLayout from "../components/AuthLayout";
import AuthInput from "../components/AuthInput";
import useAuth from "../hooks/useAuth";
import { getApiError } from "../utils/apiError";

const Signup = () => {

    const navigate = useNavigate();

    const { register } = useAuth();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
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

        if (formData.name.trim().length < 2) {
            newErrors.name = "Name must contain at least 2 characters";
        } else if (formData.name.trim().length > 100) {
            newErrors.name = "Name cannot exceed 100 characters";
        }

        if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
        ) {
            newErrors.email = "Enter a valid email address";
        }

        if (formData.password.length < 8) {
            newErrors.password = "Password must contain at least 8 characters";
        } else if (formData.password.length > 128) {
            newErrors.password = "Password cannot exceed 128 characters";
        }

        if (!formData.confirmPassword) {
            newErrors.confirmPassword = "Please confirm your password";
        } else if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = "Passwords do not match";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const getPasswordStrength = () => {

        const password = formData.password;

        let score = 0;

        if (password.length >= 8) score++;
        if (password.length >= 12) score++;
        if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score++;
        if (/\d/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;

        return score;
    };

    const strength = getPasswordStrength();

    const strengthLabel =
        strength <= 2
            ? "Weak"
            : strength <= 3
                ? "Moderate"
                : "Strong";

    const strengthColor =
        strength <= 2
            ? "bg-red-500"
            : strength <= 3
                ? "bg-yellow-500"
                : "bg-emerald-500";

    const handleSubmit = async (event) => {

        event.preventDefault();

        if (loading || !validateForm()) {
            return;
        }

        setLoading(true);
        setServerError("");

        try {

            await register({
                name: formData.name.trim(),
                email: formData.email.trim(),
                password: formData.password,
            });

            navigate("/login", {
                replace: true,
                state: {
                    message: "Account created successfully. Please sign in.",
                },
            });

        } catch (error) {

            setServerError(getApiError(error));

        } finally {

            setLoading(false);
        }
    };

    return (
        <AuthLayout
            title="Create Account"
            subtitle="Start your journey towards better emotional wellness."
        >

            {serverError && (
                <div role="alert" className="flex gap-3 p-4 mb-6 rounded-xl
                    bg-red-500/10 border border-red-500/20
                    text-red-400 text-sm">

                    <AlertCircle size={20} className="shrink-0" />

                    {serverError}

                </div>
            )}

            <form
                onSubmit={handleSubmit}
                className="space-y-5"
                noValidate
            >

                <AuthInput
                    label="Full Name"
                    name="name"
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={handleChange}
                    icon={UserRound}
                    error={errors.name}
                    autoComplete="name"
                    disabled={loading}
                />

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
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={handleChange}
                    icon={LockKeyhole}
                    error={errors.password}
                    autoComplete="new-password"
                    disabled={loading}
                />

                {formData.password && (
                    <div>

                        <div className="flex gap-2">

                            {[1, 2, 3, 4, 5].map((level) => (
                                <div
                                    key={level}
                                    className={`h-1.5 flex-1 rounded-full
                                        ${level <= strength
                                            ? strengthColor
                                            : "bg-slate-800"
                                        }`}
                                />
                            ))}

                        </div>

                        <p className="text-xs text-slate-400 mt-2">
                            Estimated password strength: {strengthLabel}
                        </p>

                    </div>
                )}

                <AuthInput
                    label="Confirm Password"
                    name="confirmPassword"
                    type="password"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    icon={LockKeyhole}
                    error={errors.confirmPassword}
                    autoComplete="new-password"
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
                            Creating Account...
                        </>
                    ) : (
                        <>
                            Create Account
                            <ArrowRight size={20} />
                        </>
                    )}

                </button>

            </form>

            <p className="text-center text-slate-400 mt-8">

                Already have an account?{" "}

                <Link
                    to="/login"
                    className="text-cyan-400 font-semibold
                        hover:text-cyan-300"
                >
                    Sign In
                </Link>

            </p>

        </AuthLayout>
    );
};

export default Signup;