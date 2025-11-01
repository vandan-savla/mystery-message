'use client'
import React, { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import axios, { AxiosError } from 'axios'
import { toast } from 'sonner'
import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { DynaPuff } from 'next/font/google'
import { ApiResponse } from '@/types/apiResponse'
import Link from 'next/link'

const dynapuff = DynaPuff({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700'],
})

export default function VerifyPage() {
    const { username } = useParams<{ username: string }>()
    const router = useRouter()

    const [code, setCode] = useState('')
    const [isVerifying, setIsVerifying] = useState(false)

    const handleVerify = async (e: React.FormEvent) => {
        e.preventDefault()
        if (code.trim().length !== 6) {
            toast.error('Verification code must be 6 digits long')
            return
        }

        try {
            setIsVerifying(true)
            const response = await axios.post('/api/verify-code', { username, code })
            toast.success(response.data.message || 'Account verified successfully')
            router.replace('/sign-in')
        } catch (error) {
            const axiosError = error as AxiosError<ApiResponse>
            toast.error(axiosError.response?.data.message || 'Verification failed')
        } finally {
            setIsVerifying(false)
        }
    }

    return (
        <div
            className={`flex min-h-screen flex-col items-center justify-center bg-linear-to-br from-(--color-green) via-(--color-yellow) to-(--color-pink) p-6 ${dynapuff.className}`}
        >
            <div className="w-full max-w-md bg-white/95 rounded-2xl shadow-xl p-8 border border-(--color-teal)/30 backdrop-blur-sm text-center">
                <h2 className="text-2xl font-bold text-(--color-teal) mb-4">
                    Verify Your Account
                </h2>
                <p className="text-gray-600 mb-6">
                    Enter the 6-digit verification code sent to your email for <br />
                    <span className="font-semibold text-(--color-teal)">
                        @{username}
                    </span>
                </p>

                <form onSubmit={handleVerify} className="space-y-4">
                    <Input
                        type="text"
                        maxLength={6}
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        placeholder="_ _ _ _ _ _"
                        className="text-center text-lg tracking-widest border-(--color-teal)/40 focus-visible:ring-(--color-teal)"
                    />

                    <Button
                        type="submit"
                        disabled={isVerifying}
                        className="w-full bg-(--color-teal) hover:bg-(--color-secondary) text-white font-semibold transition-all duration-300 rounded-xl py-2"
                    >
                        {isVerifying ? (
                            <>
                                <Loader2 className="mr-2 animate-spin" /> Verifying...
                            </>
                        ) : (
                            'Verify Account'
                        )}
                    </Button>
                </form>

                <p className="mt-4 text-sm text-gray-600">
                    Didn't get the code?  <Link
                        href="/sign-up"
                        className="text-(--color-red) font-medium hover:underline"
                    >
                        Sign Up
                    </Link>  again to generate a new one.
                </p>
            </div>
        </div>
    )
}
