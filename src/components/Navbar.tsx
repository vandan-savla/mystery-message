'use client'

import { usePathname, useRouter } from "next/navigation"
import { DynaPuff } from "next/font/google"
import { motion } from "framer-motion"
import { signOut } from "next-auth/react"
import { MessageCircle, Home, LogOut, User } from "lucide-react"
import { JSX, useEffect, useState } from "react"
import axios from "axios"

const dynapuff = DynaPuff({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
})

export default function Navbar() {
    const pathname = usePathname()
    const router = useRouter()
    const [username, setUsername] = useState<string | null>(null)

    // Load username from session
    useEffect(() => {
        const fetchSession = async () => {
            try {
                const { data: session } = await axios.get("/api/auth/session")
                if (session?.user?.username) setUsername(session.user.username)
            } catch (err) {
                console.error("Failed to load session username:", err)
            }
        }
        fetchSession()
    }, [])

    const links = [
        { href: "/dashboard", label: "Dashboard", icon: <Home className="w-5 h-5" /> },
        { href: "/dashboard/profile", label: "Profile", icon: <User className="w-5 h-5" /> },
        // username
        //     ? { href: `/username/${username}`, label: "Share Link", icon: <MessageCircle className="w-5 h-5" /> }
        //     : null,
    ].filter(Boolean) as { href: string; label: string; icon: JSX.Element }[]

    const handleNavigate = (href: string) => {
        router.push(href)
    }

    const handleLogout = async () => {
        await signOut({ redirect: false })
        router.push("/sign-in")
    }

    return (
        <motion.nav
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, type: "spring" }}
            className={`sticky top-0 z-50 w-full flex items-center justify-between px-4 py-3 
                bg-gradient-to-r from-[var(--color-teal)] via-[var(--color-yellow)] to-[var(--color-pink)]
                shadow-lg rounded-b-2xl border-b-4 border-[var(--color-green)] backdrop-blur-lg ${dynapuff.className}`}
        >
            {/* === Left Brand === */}
            <button
                onClick={() => handleNavigate("/dashboard")}
                className="text-2xl font-extrabold text-white drop-shadow-lg flex items-center gap-2 transition-transform hover:scale-105"
            >
                💌 Mystery Message
            </button>

            {/* === Center Links === */}
            <div className="flex items-center gap-6">
                {links.map((link) => (
                    <button
                        key={link.href}
                        onClick={() => handleNavigate(link.href)}
                        className={`flex items-center gap-2 px-3 py-2 rounded-xl text-slate-800 font-semibold transition-all
                            ${pathname === link.href
                                ? "bg-white/30 shadow-md scale-105"
                                : "hover:bg-white/20 hover:scale-105"
                            }`}
                    >
                        {link.icon}
                        <span>{link.label}</span>
                    </button>
                ))}
            </div>

            {/* === Right Logout Button === */}
            <motion.button
                whileHover={{ scale: 1.1, rotate: 3 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLogout}
                className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-2xl font-bold shadow-md transition-all duration-75"
            >
                <LogOut className="w-4 h-4" />
                Logout
            </motion.button>
        </motion.nav>
    )
}
