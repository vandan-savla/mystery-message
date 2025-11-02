// app/(withNavbar)/layout.tsx
import Navbar from "@/components/Navbar"

export default function WithNavbarLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
        </div>
    )
}
