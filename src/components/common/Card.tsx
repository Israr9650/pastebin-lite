import React from "react";

interface CardProps {
    children: React.ReactNode;
    className?: string;
}

export function Card({ children, className = "" }: CardProps) {
    return (
        <div className={`rounded-xl border border-[#333] bg-[#0A0A0A] shadow-sm ${className}`}>
            {children}
        </div>
    );
}
