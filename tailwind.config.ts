import type { Config } from "tailwindcss"

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                teal: "var(--color-teal)",
                green: "var(--color-green)",
                pink: "var(--color-pink)",
                yellow: "var(--color-yellow)",
                red: "var(--color-red)",
                primary: "var(--color-primary)",
                secondary: "var(--color-secondary)",
                accent: "var(--color-accent)",
                success: "var(--color-success)",
                danger: "var(--color-danger)",
            },
            fontFamily: {
                dynapuff: ["var(--font-dynapuff)", "cursive"],
            },
            backgroundImage: {
                "mystery-gradient":
                    "linear-gradient(135deg, var(--color-green), var(--color-yellow), var(--color-pink))",
            },
            borderRadius: {
                xl: "var(--radius-xl)",
                lg: "var(--radius-lg)",
                md: "var(--radius-md)",
                sm: "var(--radius-sm)",
            },
        },
    },
    plugins: [],
}

export default config
