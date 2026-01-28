import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    icon?: React.ReactNode;
}

export function Input({ label, error, icon, className = "", ...props }: InputProps) {
    return (
        <div className="w-full space-y-1.5">
            {label && <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider">{label}</label>}
            <div className="relative group">
                {icon && (
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none group-focus-within:text-gray-300 transition-colors">
                        {icon}
                    </div>
                )}
                <input
                    className={`w-full rounded-md border bg-black px-3 py-2.5 text-sm text-gray-200 placeholder:text-gray-700 transition-all duration-200 outline-none
          ${icon ? "pl-10" : ""}
          ${error
                            ? "border-red-900 focus:border-red-500"
                            : "border-[#333] hover:border-[#444] focus:border-gray-500"
                        } ${className}`}
                    {...props}
                />
            </div>
            {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
        </div>
    );
}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    error?: string;
}

export function Textarea({ label, error, className = "", ...props }: TextareaProps) {
    return (
        <div className="w-full space-y-1.5">
            {label && <label className="block text-xs font-medium text-gray-500 uppercase tracking-wider">{label}</label>}
            <div className="relative group">
                <textarea
                    className={`w-full rounded-md border bg-black px-3 py-3 text-sm font-mono text-gray-200 placeholder:text-gray-700 transition-all duration-200 outline-none
          ${error
                            ? "border-red-900 focus:border-red-500"
                            : "border-[#333] hover:border-[#444] focus:border-gray-500"
                        } ${className}`}
                    {...props}
                />
            </div>
            {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
        </div>
    );
}
