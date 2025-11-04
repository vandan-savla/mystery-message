// app/(withNavbar)/layout.tsx
import Navbar from "@/components/Navbar"

export default function WithNavbarLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-linear-to-br from-[var(--color-green)] via-[var(--color-yellow)] to-[var(--color-pink)] ">{children}</main>
        </>
    )
}
