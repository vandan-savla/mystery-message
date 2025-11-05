'use client'
import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { useState } from "react"
import { toast } from "sonner"
import { redirect, useRouter } from "next/navigation"
import Link from "next/link"
import { Loader2 } from "lucide-react"
import { signInSchema } from "@/schemas/signInSchema"
import { ApiResponse } from "@/types/apiResponse"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

import { DynaPuff } from "next/font/google"
import { getSession, signIn } from "next-auth/react"
import { AxiosError } from "axios"

const dynapuff = DynaPuff({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
})

export default function SignInPage() {
    const [username, setUsername] = useState("")
    const [isSubmitting, setIsSubmitting] = useState(false)

    const router = useRouter()

    const form = useForm<z.infer<typeof signInSchema>>({
        resolver: zodResolver(signInSchema),
        defaultValues: {
            identifier: "",
            password: "",
        },
    })

    const onSubmit = async (data: z.infer<typeof signInSchema>) => {
        setIsSubmitting(true)
        try {
            const response = await signIn("credentials", {
                identifier: data.identifier,
                password: data.password,
                redirect: false,
            })
            if (response?.error) {
                toast.error(response.error)
            } else {
                await getSession() // ensures cookie is synced
                router.refresh()
                router.push("/dashboard")
            }
        } catch (error) {
            const axiosError = error as AxiosError<ApiResponse>
            toast.error(axiosError.response?.data.message ?? "Error signing in")
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <div
            className={`flex min-h-screen flex-col items-center justify-center bg-linear-to-br from-(--color-green) via-(--color-yellow) to-(--color-pink) p-6 ${dynapuff.className}`}
        >
            {/* Header */}
            <div className="text-center mb-8">
                <h1 className="text-5xl font-extrabold text-(--color-teal)drop-shadow-md">
                    Mystery Message
                </h1>
                <p className="text-(--color-red) text-lg mt-2 font-medium">
                    Message anyone anonymously
                </p>
            </div>

            {/* Card */}
            <div className="w-full max-w-md bg-white/95 rounded-2xl shadow-xl p-8 border border-(--color-teal)/30 backdrop-blur-sm">
                <h2 className="text-3xl font-semibold mb-6 text-center text-(--color-pink)">
                    Welcome Back !
                </h2>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        {/* Identifier Field */}
                        <FormField
                            name="identifier"
                            control={form.control}
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-(--color-teal)">
                                        Username or Email
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="Enter your username or email"
                                            {...field}
                                            className="border-(--color-teal)/40 focus-visible:ring-(--color-teal)"
                                            onChange={(e) => {
                                                field.onChange(e)
                                                setUsername(e.target.value)
                                            }}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* Password Field */}
                        <FormField
                            name="password"
                            control={form.control}
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-(--color-teal)">
                                        Password
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            type="password"
                                            placeholder="Enter your password"
                                            {...field}
                                            className="border-(--color-teal)/40 focus-visible:ring-(--color-teal)"
                                        />
                                    </FormControl>

                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* Submit Button */}
                        <Button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full bg-(--color-teal) hover:bg-(--color-secondary) text-white font-semibold transition-all duration-300 rounded-xl py-2 cursor-pointer"
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 className="mr-2 animate-spin" /> Please Wait...
                                </>
                            ) : (
                                "Sign In"
                            )}
                        </Button>
                    </form>
                </Form>

                {/* Footer */}
                <div className="mt-6 text-center text-sm">
                    <span className="text-gray-600">Don’t have an account? </span>
                    <Link
                        href="/sign-up"
                        className="text-(--color-red) font-medium hover:underline"
                    >
                        Sign Up
                    </Link>
                </div>
            </div>
        </div>
    )

}
