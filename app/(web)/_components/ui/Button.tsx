import React from "react"
import Link from "next/link";

export default function Button({children, type, loginOrNot = false, onClick, className = "", classNameWrapper = ""}: {
    children: React.ReactNode;
    type: "primary" | "secondary";
    loginOrNot?: boolean;
    onClick?: () => void;
    className?: string;
    classNameWrapper?: string;
}) {
    const bgClass =
        type === "primary"
            ? "bg-[#101049] text-white text-xl rounded-xl"
            : "bg-gray-100 text-black text-xl rounded-xl";

    const baseClass = `${className} ${bgClass} inline-flex justify-center items-center cursor-pointer relative px-7 h-13 font-semibold transition-all duration-700 hover:-translate-y-1 hover:opacity-90 hover:shadow-lg hover:shadow-gray-600/30`;

    return (
        <div className={`relative group px-4 w-max ${classNameWrapper}`}>
            <div
                className="absolute inset-0 duration-1000 opacity-60 transition-all bg-gradient-to-l from-indigo-500 via-pink-500 to-yellow-400 rounded-xl blur-lg filter group-hover:opacity-100 group-hover:duration-200"></div>

            {loginOrNot ? (
                <Link href="/login" className={baseClass}>
                    {children}
                </Link>
            ) : (
                <button className={baseClass} onClick={onClick}>
                    {children}
                </button>
            )}
        </div>
    );
}
