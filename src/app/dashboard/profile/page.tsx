// 'use client'
// import { useState, useEffect } from 'react'
// import axios, { AxiosError } from 'axios'
// import { Switch } from "@/components/ui/switch"
// import { toast } from 'sonner'
// import { Loader2, Copy, Share2 } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { DynaPuff } from "next/font/google"
// import { authOptions } from '@/app/api/auth/[...nextauth]/options'
// import { ApiResponse } from '@/types/apiResponse'

// const dynapuff = DynaPuff({
//     subsets: ["latin"],
//     weight: ["400", "500", "600", "700"],
// })

// export default function ProfilePage() {
//     const [isAccepting, setIsAccepting] = useState(false)
//     const [loading, setLoading] = useState(true)
//     const [username, setUsername] = useState("")
//     const [copied, setCopied] = useState(false)
//     // load user details from NextAuth session and populate state
//     useEffect(() => {
//         const loadFromSession = async () => {
//             try {
//                 const { data: session } = await axios.get("/api/auth/session")
//                 if (session?.user) {
//                     setUsername(
//                         session.user.username
//                     )

//                     setIsAccepting(
//                         session.user.isAcceptingMessages || false
//                     )
//                 }
//             } catch (err) {
//                 console.error("Failed to load session:", err)
//                 toast.error("Failed to load profile info from session")
//             }
//         }
//         loadFromSession()
//     }, [])

//     // console.log("Session Callback: ", session)
//     useEffect(() => {
//         const fetchProfile = async () => {

//             try {
//                 console.log("pass")
//             } catch (err) {
//                 console.error(err)
//                 toast.error("Failed to load profile info")
//             } finally {
//                 setLoading(false)
//             }
//         }
//         fetchProfile()
//     }, [])

//     const handleToggle = async () => {
//         try {
//             setIsAccepting(!isAccepting)
//             const response = await axios.post("/api/accept-messages", { acceptMessages: !isAccepting })

//             toast.success(`You are now ${!isAccepting ? "accepting" : "not accepting"} messages`)
//         } catch (error) {
//             const axiosError = error as AxiosError<ApiResponse>
//             console.log(axiosError.response?.data.message)

//             toast.error(axiosError.response?.data.message || "Failed to update preference")
//         }
//     }

//     const profileLink = `${process.env.NEXT_PUBLIC_URL}/${username}`

//     const handleCopy = () => {
//         navigator.clipboard.writeText(profileLink)
//         setCopied(true)
//         toast.success("Profile link copied!")
//         setTimeout(() => setCopied(false), 1500)
//     }

//     if (loading) {
//         return (
//             <div className="flex min-h-screen items-center justify-center bg-var(--color-yellow)">
//                 <Loader2 className="animate-spin text-var(--color-teal)" size={40} />
//             </div>
//         )
//     }

//     return (
//         <div
//             className={`min-h-screen flex flex-col items-center justify-center p-6 bg-linear-to-br from-(--color-green) via-(--color-yellow) to-(--color-pink) ${dynapuff.className}`}
//         >
//             <div className="w-full max-w-md bg-white/90 rounded-2xl shadow-xl p-8 text-center border border-(--color-teal)/30 backdrop-blur-sm">
//                 <h2 className="text-3xl font-bold text-(--color-teal)">Profile</h2>
//                 <p className="text-gray-600 mt-2 mb-6">Manage your Mystery Message settings</p>

//                 {/* Toggle */}
//                 <div className="flex items-center justify-between bg-(--color-yellow)/30 p-4 rounded-xl mb-6">
//                     <p className="font-medium text-gray-700">Accept Anonymous Messages</p>
//                     <Switch checked={isAccepting} onCheckedChange={handleToggle} />
//                 </div>

//                 {/* Shareable Link */}
//                 <div className="p-4 bg-(--color-green)/20 rounded-xl flex flex-col items-center">
//                     <p className="font-semibold text-gray-700 mb-2">Your Sharable Link:</p>
//                     <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg border border-(--color-teal)/30 w-full justify-between">
//                         <span className="truncate text-gray-600 text-sm">{profileLink}</span>
//                         <div className="flex items-center gap-2">
//                             <Button size="icon" variant="ghost" onClick={handleCopy}>
//                                 {copied ? <span>✅</span> : <Copy className="h-4 w-4 text-(--color-teal)" />}
//                             </Button>
//                             <Button
//                                 size="icon"
//                                 variant="ghost"
//                                 onClick={() => window.open(`${profileLink}`, "_blank")}
//                             >
//                                 <Share2 className="h-4 w-4 text-(--color-red)" />
//                             </Button>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     )
// }
"use client";

import { useState, useEffect } from "react";
import axios, { AxiosError } from "axios";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import { Loader2, Copy, Share2, MailCheck, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DynaPuff } from "next/font/google";
import { ApiResponse } from "@/types/apiResponse";

const dynapuff = DynaPuff({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
});

export default function ProfilePage() {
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
                const { data: session } = await axios.get("/api/auth/session");
                if (session?.user) {
                    setUsername(session.user.username);
                    setEmail(session.user.email);
                    setNewEmail(session.user.email);
                    setIsVerified(session.user.emailVerified || false);
                    setIsAccepting(session.user.isAcceptingMessages || false);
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
            await axios.post("/api/accept-messages", { acceptMessages: !isAccepting });
            toast.success(
                `You are now ${!isAccepting ? "accepting" : "not accepting"} messages`
            );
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
        setTimeout(() => setCopied(false), 1500);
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
            className={`min-h-screen flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[var(--color-green)] via-[var(--color-yellow)] to-[var(--color-pink)] ${dynapuff.className}`}
        >
            <div className="w-full max-w-md bg-white/90 rounded-2xl shadow-xl p-8 text-center border border-[var(--color-teal)]/30 backdrop-blur-sm">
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
                <div className="p-4 bg-[var(--color-green)]/20 rounded-xl flex flex-col items-center">
                    <p className="font-semibold text-gray-700 mb-2">
                        Your Sharable Link:
                    </p>
                    <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg border border-[var(--color-teal)]/30 w-full justify-between">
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
                </div>
            </div>
        </div>
    );
}
