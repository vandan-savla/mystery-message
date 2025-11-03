"use client";

import { useState, use, Usable } from "react";
import { motion } from "framer-motion";
import { DynaPuff } from "next/font/google";
import { Dice3, Lock, Send } from "lucide-react";
import axios, { AxiosError } from "axios";
import { toast } from "sonner";
import { useParams } from "next/navigation";
import { ApiResponse } from "@/types/apiResponse";
// import Navebar from "@/components/Navbar";
const dynapuff = DynaPuff({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
});
export default function SendMessagePage() {
    const { username } = useParams();
    const [message, setMessage] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!message.trim()) {
            toast.error("Message cannot be empty");
            return;
        }

        try {
            const response = await axios.post("/api/send-message", {
                username,
                content: message,
            });
            if (response.status === 200) {
                setSubmitted(true);
                setMessage("");
                toast.success(response.data.message || "Message sent successfully");
            }
        } catch (error) {
            const axiosError = error as AxiosError<ApiResponse>
            console.log(axiosError.response?.data.message)
            toast.error(axiosError.response?.data.message || "An error occurred while sending the message");
        }
    };

    return (

        <div
            className={`min-h-screen flex flex-col justify-between items-center p-6 bg-gradient-to-br to-[var(--color-pink)] via-[var(--color-yellow)] from-[var(--color-green)] ${dynapuff.className}`}
        >
            <div className="flex flex-col items-center w-full max-w-md mt-12">
                {/* Profile bubble */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full bg-white/95 rounded-[2rem] shadow-xl backdrop-blur-md overflow-hidden border border-white/30"
                >
                    <div className="flex items-center gap-3 px-5 py-4 border-b border-white/50 bg-gradient-to-r from-[var(--color-teal)]/10 to-[var(--color-green)]/10">
                        <div>
                            <h2 className="text-lg font-bold text-gray-800">@{username}</h2>
                            <p className="text-sm text-gray-500">send me anonymous messages!</p>
                        </div>
                    </div>

                    {/* Message input */}
                    {/* Message input */}
                    <form onSubmit={handleSubmit} className="flex flex-col items-center px-6 py-8">
                        {submitted ? (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-center text-gray-700 text-lg font-semibold"
                            >
                                💌 Message sent anonymously!
                            </motion.div>
                        ) : (
                            <>
                                {/* Wrap textarea + dice inside relative container */}
                                <div className="relative w-full">
                                    <textarea
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        placeholder="Type your anonymous message..."
                                        className="w-full min-h-[140px] rounded-2xl border border-gray-300 bg-white/90 p-4 pr-12 text-gray-800 placeholder-gray-400 text-base focus:outline-none focus:ring-4 focus:ring-[var(--color-teal)]/30 resize-none shadow-sm transition-all"
                                        minLength={5}
                                        maxLength={100}
                                        required
                                    />

                                    {/* Dice button INSIDE textarea bottom-right */}
                                    <button
                                        type="button"
                                        onClick={async () => {
                                            try {
                                                const res = await axios.get("/api/random-message");
                                                setMessage(res.data.message);
                                            } catch {
                                                toast.error("Failed to get random question");
                                            }
                                        }}
                                        className="absolute bottom-3 right-3 w-8 h-8 flex items-center justify-center rounded-full border-1 hover:scale-110 transition-all"
                                    >
                                        <span className="text-xl">🎲</span>
                                    </button>
                                </div>

                                {/* Character counter */}
                                <div className="flex justify-center mt-2 text-sm w-full">
                                    <span
                                        className={`${message.length >= 100 ? "text-red-500 font-medium" : "text-gray-500"} transition-all`}
                                    >
                                        {message.length >= 100 ? "Character limit reached" : `${message.length}/100`}
                                    </span>
                                </div>

                                {/* Submit button */}
                                <button
                                    type="submit"
                                    className="mt-5 flex items-center justify-center gap-2 w-full bg-[var(--color-teal)] hover:bg-[var(--color-pink)] text-white font-bold py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 active:scale-95"
                                >
                                    <Send className="w-5 h-5" /> Send Anonymously
                                </button>
                            </>
                        )}
                    </form>

                </motion.div>

                {/* Footer note */}
                <div className="flex items-center gap-2 text-sm text-[var(--color-black)] mt-6">
                    <Lock className="w-4 h-4" />
                    anonymous q&a
                </div>
            </div>

            {/* CTA */}
            <div className="text-center mt-10 mb-4">
                <p className="text-white mb-2">👇 Want to get your own messages?</p>
                <button
                    onClick={() => (window.location.href = "/")}
                    className="bg-black text-white font-bold px-8 py-3 rounded-full hover:scale-105 transition-transform hover:bg-[var(--color-pink)]/70 shadow-lg hover:shadow-xl active:scale-95 w-100"
                >
                    Get your own messages!
                </button>
                <div className="text-sm text-white mt-4">Terms · Privacy</div>
            </div>
        </div >

    );
}
