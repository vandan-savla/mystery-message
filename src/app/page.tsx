import Image from "next/image";

export default function Home() {
  return (

    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100">
      <h1 className="mb-4 text-4xl font-bold">Welcome to the Home Page</h1>
      <Image
        src="/next-logo.png"
        alt="Next.js Logo"
        width={200}
        height={200}
      />
    </div>
  );
}
