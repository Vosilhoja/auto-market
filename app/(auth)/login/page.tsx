"use client";
import Link from 'next/link';
import {useState} from "react";
import Button from "../../(web)/_components/ui/Button";

export default function SignInAndSignUp() {
    const [mode, setMode] = useState<"signin" | "signup">("signin");

    return (
        <div className="flex items-center justify-center h-screen">
            <div className="w-[1200px] overflow-hidden bg-gray-800 h-[800px] rounded-2xl relative p-[30px]">
                <div
                    className="z-40 flex px-10 text-center gap-15 items-center justify-center flex-col h-[92.5%] bg-gray-950 w-[520px] absolute text-white"
                    style={{
                        left: mode === "signin" ? "30px" : "calc(50% + 50px)",
                        borderRadius: mode === "signin" ? "10px 120px 120px 10px" : "120px 10px 10px 120px",
                        transition: "all 1s ease"
                    }}>
                    {mode === "signin" ? (
                        <>
                            <h1 className="text-6xl font-semibold">Welcome Back!</h1>
                            <p className="text-3xl tracking-wide">Enter your personal details to use all of site
                                features</p>

                            <label htmlFor="signin" onClick={() => setMode("signup")}>
                                <Button type="secondary" className="px-15">Sign In</Button>
                            </label>
                        </>
                    ) : (
                        <>
                            <h1 className="text-6xl font-semibold">Hello, Friend!</h1>
                            <p className="text-3xl tracking-wide">Register, with your personal details to use all of
                                site features</p>

                            <label htmlFor="signin" onClick={() => setMode("signin")}>
                                <Button type="secondary" className="px-15">Login</Button>
                            </label>
                        </>
                    )}
                </div>
                <div
                    className="w-[620px] h-[92.5%] absolute z-20"
                    style={{
                        left: mode === "signup" ? "30px" : "calc(50% - 50px)",
                        transition: "all 0.8s cubic-bezier(0.4,0,0.2,1)"
                    }}
                >
                    <div
                        className="w-full h-full rounded-[40px]  flex items-center justify-center px-14">

                        {mode === "signin" ? (
                            <form className="flex flex-col gap-7 w-full max-w-[420px]">
                                <h1 className="text-5xl mb-10
                                 text-center text-white font-bold">Sign In</h1>

                                <div className="flex flex-col gap-2">
                                    <label className="text-sm tracking-wide text-gray-400">Username</label>
                                    <input
                                        type="text"
                                        placeholder="Enter your username"
                                        className="px-5 py-4 rounded-xl bg-gray-800/70 border border-gray-700 text-white text-lg outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/40 transition-all duration-300"
                                    />
                                </div>

                                <div className="flex flex-col gap-2">
                                    <label className="text-sm tracking-wide text-gray-400">Password</label>
                                    <input
                                        type="password"
                                        placeholder="Enter your password"
                                        className="px-5 py-4 rounded-xl bg-gray-800/70 border border-gray-700 text-white text-lg outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/40 transition-all duration-300"
                                    />
                                </div>

                                <Button
                                    type="primary"
                                    className="mt-4 py-4 text-lg rounded-xl shadow-lg hover:shadow-indigo-500/30 transition-all duration-300"
                                >
                                    Login
                                </Button>

                            </form>
                        ) : (
                            <form className="flex flex-col gap-7 w-full max-w-[420px]">
                                <h1 className="text-5xl mb-10
                                 text-center text-white font-bold">Sign Up</h1>

                                <div className="flex flex-col gap-2">
                                    <label className="text-sm tracking-wide text-gray-400">Username</label>
                                    <input
                                        type="text"
                                        placeholder="Choose username"
                                        className="px-5 py-4 rounded-xl bg-gray-800/70 border border-gray-700 text-white text-lg outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/40 transition-all duration-300"
                                    />
                                </div>

                                <div className="flex flex-col gap-2">
                                    <label className="text-sm tracking-wide text-gray-400">Email</label>
                                    <input
                                        type="email"
                                        placeholder="Enter your email"
                                        className="px-5 py-4 rounded-xl bg-gray-800/70 border border-gray-700 text-white text-lg outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/40 transition-all duration-300"
                                    />
                                </div>

                                <div className="flex flex-col gap-2">
                                    <label className="text-sm tracking-wide text-gray-400">Password</label>
                                    <input
                                        type="password"
                                        placeholder="Create password"
                                        className="px-5 py-4 rounded-xl bg-gray-800/70 border border-gray-700 text-white text-lg outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/40 transition-all duration-300"
                                    />
                                </div>

                                <Button
                                    type="primary"
                                    className="mt-4 py-4 text-lg rounded-xl shadow-lg hover:shadow-indigo-500/30 transition-all duration-300"
                                >
                                    Sign Up
                                </Button>

                            </form>
                        )}

                    </div>
                </div>
                <div className="relative hidden text-white">
                    <div>
                        <input className="hidden"
                               onClick={() => setMode("signin")}
                               id="login"
                               type="radio"
                               name="ligonOrSignIn"
                               defaultChecked={true}
                        />
                        <input className="hidden"
                               onClick={() => setMode("signup")}
                               id="signin"
                               type="radio"
                               name="ligonOrSignIn"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};