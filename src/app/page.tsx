import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (

    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100">
      <h1 className="mb-4 text-4xl font-bold">Welcome to the Home Page</h1>
      <Link href="/dashboard" className="text-blue-500 hover:underline">
        Go to Dashboard
      </Link>

      <Link href="/sign-in" className="text-blue-500 hover:underline">
        Sign In
      </Link>

      <Link href="/sign-up" className="text-blue-500 hover:underline">
        Sign Up
      </Link>

    </div>
  );
}
