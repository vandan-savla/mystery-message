'use client'
import { useEffect, useState } from 'react'
import axios, { AxiosError } from 'axios'
import { Loader2, MessageCircle, Trash2, X } from 'lucide-react'
import { DynaPuff } from "next/font/google"
import { toast } from 'sonner'
import { AnimatePresence, motion } from 'framer-motion'
import { Message } from '@/model/User'
import { ApiResponse } from '@/types/apiResponse'
// import Navbar from "@/components/Navbar"

const dynapuff = DynaPuff({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
})

export default function DashboardPage() {
    const [messages, setMessages] = useState<Message[]>([])
    const [loading, setLoading] = useState(true)
    const [selectedMessage, setSelectedMessage] = useState<any | null>(null);

    const handleDelete = async (id: string) => {
        try {
            const response = await axios.delete(`/api/delete-message/${id}/`);
            if (response.status === 200) {
                setMessages(messages.filter(msg => msg._id !== id));
                toast.success("Message deleted successfully");
                setSelectedMessage(null);
            }
        } catch (error) {
            const axiosError = error as AxiosError<ApiResponse>
            console.log(axiosError.response?.data.message)
            toast.error(axiosError.response?.data.message || "Failed to delete message");
        }
    }

    useEffect(() => {
        const fetchMessages = async () => {
            try {
                const res = await axios.get("/api/get-messages")
                setMessages(res.data.messages)

            } catch (error) {
                const axiosError = error as AxiosError<ApiResponse>
                if (axiosError.response?.data.message == "No messages found for user") {
                    setMessages([])
                    return;
                }
                toast.error(axiosError.response?.data.message || "Failed to fetch messages")

            } finally {
                setLoading(false)
            }
        }
        fetchMessages()
    }, [])

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-var(--color-yellow)">
                <Loader2 className="animate-spin text-var(--color-teal)" size={40} />
            </div>
        )
    }
    return (
        <>
            {/* <Navbar /> */}
            <div
                className={`relative min-h-screen flex flex-col items-center p-8 bg-linear-to-br from-[var(--color-green)] via-[var(--color-yellow)] to-[var(--color-pink)] ${dynapuff.className}`}
            >
                <h1 className="text-4xl md:text-5xl font-extrabold text-[var(--color-teal)] drop-shadow mb-10 text-center">
                    Your Mystery Messages 💌
                </h1>

                {messages.length === 0 ? (
                    <div className="flex flex-col items-center justify-center text-center bg-white/80 p-8 rounded-2xl shadow-lg border border-[var(--color-teal)]/30 backdrop-blur-sm max-w-md">
                        <MessageCircle className="h-10 w-10 text-[var(--color-teal)] mb-3" />
                        <p className="text-xl font-semibold text-gray-700 mb-1">
                            No messages yet!
                        </p>
                        <p className="text-sm text-gray-600">
                            Share your link and start receiving anonymous messages 👀
                        </p>
                    </div>
                ) : (
                    <div className="w-full max-w-6xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {messages.map((msg, index) => {
                            const date = new Date(msg.createdAt);
                            const formattedDate = date.toLocaleDateString("en-GB");
                            const formattedTime = date.toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit",
                            });

                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.05, duration: 0.4 }}
                                    onClick={() => setSelectedMessage(msg)}
                                    className="relative bg-white rounded-3xl shadow-md border border-gray-200 p-6 flex flex-col justify-between min-h-[180px] hover:shadow-lg hover:scale-[1.02] transition-all duration-300 cursor-pointer"
                                >  <button
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        handleDelete(msg.id)
                                    }}
                                    className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-700 transition-all duration-200"
                                >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                    <p className="text-gray-900 text-base md:text-lg leading-relaxed whitespace-pre-wrap mb-6">
                                        {msg.content}
                                    </p>

                                    <div className="text-right text-sm text-gray-500 font-medium leading-tight">
                                        <div>{formattedDate}</div>
                                        <div>{formattedTime}</div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                )}

                {/* ===== POPUP MODAL ===== */}
                <AnimatePresence>
                    {selectedMessage && (
                        <>
                            {/* Blur + Dim Background */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 0.9 }}
                                exit={{ opacity: 0 }}
                                className="fixed inset-0 bg-black/40 z-40 backdrop-blur-2xl"
                                onClick={() => setSelectedMessage(null)}
                            ></motion.div>

                            {/* Message Popup */}
                            <motion.div
                                initial={{ scale: 0.8, opacity: 0, y: 50 }}
                                animate={{ scale: 1, opacity: 1, y: 0 }}
                                exit={{ scale: 0.9, opacity: 0 }}
                                transition={{ duration: 0.3, type: "spring" }}
                                className="fixed z-45 inset-0 flex items-center justify-center p-4"
                            >
                                <div className="relative bg-white rounded-3xl shadow-2xl border border-[var(--color-teal)]/30 max-w-lg w-full p-8 ">
                                    <button
                                        onClick={() => setSelectedMessage(null)}
                                        className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 transition-colors"
                                    >
                                        <X className="w-6 h-6" />
                                    </button>

                                    <p className="text-gray-900 text-lg md:text-xl leading-relaxed whitespace-pre-wrap mb-6">
                                        {selectedMessage.content}
                                    </p>

                                    <div className="text-sm text-gray-500 font-medium">
                                        <div>
                                            {new Date(selectedMessage.createdAt).toLocaleDateString(
                                                "en-GB"
                                            )}
                                        </div>
                                        <div>
                                            {new Date(selectedMessage.createdAt).toLocaleTimeString(
                                                [],
                                                { hour: "2-digit", minute: "2-digit" }
                                            )}
                                        </div>
                                    </div>
                                    <div className="button-danger flex items-center justify-center mt-6 hover:scale-180 transition-all duration-200 onhover:color-red-700"
                                        onClick={() => handleDelete(selectedMessage._id)}
                                    >
                                        <Trash2 className="w-5 h-5 text-red-500"
                                            style={{ "cursor": "pointer" }} />
                                    </div>
                                </div>


                            </motion.div>
                        </>
                    )}
                </AnimatePresence>
            </div >
        </>

    );
}

