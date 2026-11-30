import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

const AuthInput = ({
    label,
    name,
    type = "text",
    placeholder,
    value,
    onChange,
    icon: Icon,
    error,
    autoComplete,
    disabled = false,
}) => {

    const [showPassword, setShowPassword] = useState(false);

    const isPassword = type === "password";

    return (
        <div className="space-y-2">

            <label
                htmlFor={name}
                className="block text-sm font-medium text-slate-300"
            >
                {label}
            </label>

            <div className="relative">

                {Icon && (
                    <Icon
                        size={19}
                        className="absolute left-4 top-1/2
                            -translate-y-1/2 text-slate-500"
                    />
                )}

                <input
                    id={name}
                    name={name}
                    type={
                        isPassword && showPassword
                            ? "text"
                            : type
                    }
                    placeholder={placeholder}
                    value={value}
                    onChange={onChange}
                    autoComplete={autoComplete}
                    disabled={disabled}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? `${name}-error` : undefined}
                    className={`w-full bg-slate-900 border
                        rounded-xl py-3.5 text-white
                        placeholder:text-slate-600
                        outline-none transition
                        focus:ring-2 focus:ring-cyan-500/20
                        disabled:opacity-60
                        ${Icon ? "pl-12" : "pl-4"}
                        ${isPassword ? "pr-12" : "pr-4"}
                        ${error
                            ? "border-red-500"
                            : "border-slate-800 focus:border-cyan-500"
                        }`}
                />

                {isPassword && (
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={
                            showPassword
                                ? "Hide password"
                                : "Show password"
                        }
                        className="absolute right-4 top-1/2
                            -translate-y-1/2 text-slate-500
                            hover:text-white"
                    >
                        {showPassword
                            ? <EyeOff size={19} />
                            : <Eye size={19} />
                        }
                    </button>
                )}

            </div>

            {error && (
                <p id={`${name}-error`} className="text-sm text-red-400">
                    {error}
                </p>
            )}

        </div>
    );
};

export default AuthInput;