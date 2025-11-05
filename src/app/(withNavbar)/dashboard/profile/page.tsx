"use client";

import { useState, useEffect } from "react";
import axios, { AxiosError } from "axios";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { Loader2, Copy, Share2, MailCheck, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DynaPuff } from "next/font/google";
import { ApiResponse } from "@/types/apiResponse";
import { getSession, useSession } from "next-auth/react";
// import Navbar from "@/components/Navbar";

const dynapuff = DynaPuff({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
});

export default function ProfilePage() {
    const { data: session } = useSession();
    const [isAccepting, setIsAccepting] = useState(false);
    const [loading, setLoading] = useState(true);
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [newEmail, setNewEmail] = useState("");
    const [isVerified, setIsVerified] = useState(true);
    const [updatingEmail, setUpdatingEmail] = useState(false);
    const [copied, setCopied] = useState(false);

    // Load user details from NextAuth session
    useEffect(() => {
        const loadFromSession = async () => {
            try {
                console.log("data ", session?.user, session);
                const isAcceptingResponse = await axios.get("/api/accept-messages");

                console.log(session?.user.isAcceptingMessages, session?.user.username)
                if (session?.user) {
                    setUsername(session?.user.username as string);
                    setEmail(session?.user.email as string);
                    setNewEmail(session?.user.email as string);
                    setIsVerified(session?.user.isVerified as boolean || false);
                    setIsAccepting(isAcceptingResponse?.data?.isAcceptingMessages as boolean || false);
                }
            } catch (err) {
                console.error("Failed to load session:", err);
                toast.error("Failed to load profile info from session");
            } finally {
                setLoading(false);
            }
        };
        loadFromSession();
    }, []);

    const handleToggle = async () => {
        try {
            setIsAccepting(!isAccepting);
            const response = await axios.post("/api/accept-messages", { acceptMessages: !isAccepting });

            console.log(response.data);
            if (response.status === 200) {
                toast.success(
                    `You are now ${!isAccepting ? "accepting" : "not accepting"} messages`
                );
            }
        } catch (error) {
            const axiosError = error as AxiosError<ApiResponse>;
            toast.error(
                axiosError.response?.data.message || "Failed to update preference"
            );
        }
    };

    const handleEmailUpdate = async () => {
        if (newEmail === email) {
            toast.info("No changes detected in email");
            return;
        }

        setUpdatingEmail(true);
        try {
            const response = await axios.post("/api/update-email", { email: newEmail });
            if (response.status === 200) {
                setEmail(newEmail);
                setIsVerified(false);
                toast.success("Verification email sent. Please verify your new email.");
            }
        } catch (error) {
            const axiosError = error as AxiosError<ApiResponse>;
            toast.error(axiosError.response?.data.message || "Failed to update email");
        } finally {
            setUpdatingEmail(false);
        }
    };

    const profileLink = `${process.env.NEXT_PUBLIC_URL}/${username}`;

    const handleCopy = () => {
        navigator.clipboard.writeText(profileLink);
        setCopied(true);
        toast.success("Profile link copied!");
        setTimeout(() => setCopied(false), 1000);
    };

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[var(--color-yellow)]">
                <Loader2 className="animate-spin text-[var(--color-teal)]" size={40} />
            </div>
        );
    }

    return (
        <div
            className={`relative top-14 flex flex-col items-center justify-center p-6 bg-linear-to-br from-[var(--color-green)] via-[var(--color-yellow)] to-[var(--color-pink)] ${dynapuff.className}`}
        >
            <div className="w-full max-w-lg bg-white/90 rounded-2xl shadow-xl p-8 text-center border border-[var(--color-teal)]/30 backdrop-blur-sm">
                <h2 className="text-3xl font-bold text-[var(--color-teal)]">
                    Profile
                </h2>
                <p className="text-gray-600 mt-2 mb-6">
                    Manage your Mystery Message settings
                </p>

                {/* Username (Read-only) */}
                <div className="mb-6 text-left">
                    <label className="block text-gray-700 font-medium mb-2">
                        Username
                    </label>
                    <input
                        type="text"
                        value={username}
                        readOnly
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600 cursor-not-allowed"
                    />
                </div>

                {/* Email (Editable + verification required) */}
                <div className="mb-6 text-left">
                    <label className="block text-gray-700 font-medium mb-2">
                        Email
                    </label>
                    <div className="flex items-center gap-2">
                        <input
                            type="email"
                            value={newEmail}
                            onChange={(e) => setNewEmail(e.target.value)}
                            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--color-teal)] outline-none"
                        />
                        <Button
                            onClick={handleEmailUpdate}
                            disabled={updatingEmail}
                            className="bg-[var(--color-teal)] hover:bg-[var(--color-pink)] text-white font-medium rounded-lg"
                        >
                            {updatingEmail ? (
                                <Loader2 className="animate-spin h-4 w-4" />
                            ) : (
                                "Update"
                            )}
                        </Button>
                    </div>
                    <div className="flex items-center mt-2 text-sm text-gray-600 gap-1">
                        {isVerified ? (
                            <>
                                <MailCheck className="w-4 h-4 text-green-500" />
                                <span>Verified</span>
                            </>
                        ) : (
                            <>
                                <Mail className="w-4 h-4 text-yellow-500" />
                                <span>Verification required</span>
                            </>
                        )}
                    </div>
                </div>

                {/* Toggle */}
                <div className="flex items-center justify-between bg-[var(--color-yellow)]/30 p-4 rounded-xl mb-6">
                    <p className="font-medium text-gray-700">Accept Anonymous Messages</p>
                    <Switch checked={isAccepting} onCheckedChange={handleToggle} />
                </div>

                {/* Shareable Link */}
                {/* <div className="p-4 bg-[var(--color-green)]/20 rounded-xl flex flex-col items-center">
                    <p className="font-semibold text-gray-700 mb-2">
                        Your Sharable Link:
                    </p>
                    <div className="flex  items-center gap-2 bg-white px-3 py-2 rounded-lg border border-[var(--color-teal)]/30 w-full justify-between">
                        <span className="truncate text-gray-600 text-sm">{profileLink}</span>
                        <div className="flex items-center gap-2">
                            <Button size="icon" variant="ghost" onClick={handleCopy}>
                                {copied ? (
                                    <span>✅</span>
                                ) : (
                                    <Copy className="h-4 w-4 text-[var(--color-teal)]" />
                                )}
                            </Button>
                            <Button
                                size="icon"
                                variant="ghost"
                                onClick={() => window.open(`${profileLink}`, "_blank")}
                            >
                                <Share2 className="h-4 w-4 text-[var(--color-red)]" />
                            </Button>
                        </div>
                    </div>
                </div> */}
                {/* Shareable Link */}
                {/* Shareable Link */}
                <div className="p-5 bg-white/80 rounded-2xl border border-[var(--color-teal)]/30 shadow-sm w-full flex flex-col items-center">
                    <p className="font-semibold text-gray-700 mb-2">Your Sharable Link</p>

                    <div
                        onClick={handleCopy}
                        className="group cursor-pointer flex items-center justify-between gap-3 px-4 py-3 bg-gradient-to-r from-[var(--color-green)]/20 via-[var(--color-yellow)]/20 to-[var(--color-pink)]/20 rounded-full w-full hover:shadow-md hover:scale-[1.01] transition-all duration-300"
                    >
                        <span className="font-medium text-gray-800 text-sm wrap select-all">
                            {profileLink}
                        </span>
                        <div className="flex items-center gap-2">
                            <span className="text-md text-gray-500 group-hover:text-gray-700">
                                {copied ? "✅" : <Copy className="h-4 w-4 text-[var(--color-teal)] group-hover:text-[var(--color-pink)] transition-all" />}
                            </span>
                        </div>

                    </div>

                    <div className="flex gap-3 mt-3">

                        <Button
                            size="sm"
                            className="rounded-full bg-[var(--color-yellow)] text-gray-700 hover:bg-[var(--color-pink)]/70 transition-all"
                            onClick={() =>
                                navigator.share
                                    ? navigator.share({
                                        title: "Mystery Message",
                                        text: "Send me an anonymous message 👀",
                                        url: profileLink,
                                    })
                                    : toast.info("Share not supported on this device")
                            }
                        >
                            Share
                        </Button>
                    </div>
                </div>


            </div>
        </div>

    );
}
