'use client'
import * as React from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { useEffect, useState } from "react"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import axios, { AxiosError } from "axios"
import Link from "next/link"
import { Loader2, Pointer } from "lucide-react"
import { signUpSchema } from "@/schemas/signUpSchema"
import { ApiResponse } from "@/types/apiResponse"
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { DynaPuff } from "next/font/google"
import { set } from "mongoose"
import { useDebounceValue } from "usehooks-ts"
import { fi } from "zod/v4/locales"
const dynapuff = DynaPuff({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700"],
})

export default function SignInPage() {
    const [username, setUsername] = useState("")
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [checkUsernameUnique, setCheckUsernameUnique] = useState(false)
    const [usernameMessage, setUsernameMessage] = useState("")
    const [debouncedUsername] = useDebounceValue(username, 500)
    const router = useRouter()

    const form = useForm<z.infer<typeof signUpSchema>>({
        resolver: zodResolver(signUpSchema),
        mode: "onChange",
        defaultValues: {
            username: "",
            email: "",
            password: "",
        },
    })

    useEffect(() => {
        const checkUsername = async () => {
            if (debouncedUsername) {
                setUsernameMessage("")
                setCheckUsernameUnique(true)
                try {
                    const response = await axios.get("/api/check-username-unique", {
                        params: {
                            username: debouncedUsername
                        }
                    })
                    console.log("Username uniqueness response:", response)
                    setUsernameMessage(response.data.message as string)
                } catch (error) {
                    const axiosError = error as AxiosError<ApiResponse>
                    setUsernameMessage(axiosError.response?.data.message as string || "Error checking username")
                }
                finally {
                    setCheckUsernameUnique(false)
                }
            }
        }
        checkUsername()
    }, [debouncedUsername])

    const onSubmit = async (data: z.infer<typeof signUpSchema>) => {
        setIsSubmitting(true)
        try {
            console.log("Submitting sign up data:", data)
            const response = await axios.post("/api/sign-up", data)
            // UI page
            console.log("Sign up response:", response)
            router.replace(`/verify/${data.username}`)
            toast.success(response.data.message)

        } catch (error) {

            const axiosError = error as AxiosError<ApiResponse>
            console.log(axiosError.response?.data.message)

            toast.error(axiosError.response?.data.message || "Error signing up")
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
                    Get Started
                </h2>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        {/* Username Field */}
                        <FormField
                            name="username"
                            control={form.control}
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-(--color-teal)">Username</FormLabel>
                                    <FormControl>
                                        <Input
                                            placeholder="Enter your username"
                                            {...field}
                                            onChange={(e) => {
                                                field.onChange(e)
                                                setUsername(e.target.value)
                                            }}
                                            className="border-(--color-teal)/40 focus-visible:ring-(--color-teal)"
                                        />
                                    </FormControl>

                                    {checkUsernameUnique ? (
                                        <p className="text-sm text-gray-500">Checking availability...</p>
                                    ) : usernameMessage ? (
                                        <p
                                            className={`text-sm ${usernameMessage.includes("available")
                                                ? "text-green-600"
                                                : "text-red-600"
                                                }`}
                                        >
                                            {usernameMessage}
                                        </p>
                                    ) : null}

                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            name="email"
                            control={form.control}
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-(--color-teal)">
                                        Email
                                    </FormLabel>
                                    <FormControl>
                                        <Input
                                            type="email"
                                            placeholder="Enter your email"
                                            {...field}
                                            className="border-(--color-teal)/40 focus-visible:ring-(--color-teal)"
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
                                "Sign Up"
                            )}
                        </Button>
                    </form>
                </Form>

                {/* Footer */}
                <div className="mt-6 text-center text-sm">
                    <span className="text-gray-600">Already have an account? </span>
                    <Link
                        href="/sign-in"
                        className="text-(--color-red) font-medium hover:underline"
                    >
                        Sign In
                    </Link>
                </div>
            </div>
        </div>
    )

}
