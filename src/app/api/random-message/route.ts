import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function GET() {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
        const prompt = `
        You are a Gen Z individual using an anonymous messaging app. 
        Your task is to write one short, natural-sounding question (3 to 6 words max) that feels like something a young adult would actually send on Instagram, Snapchat, or TikTok. 
        Use a modern Gen Z tone — casual, playful, slightly mysterious, or flirty — but keep it realistic and human. 
        The question can be funny, teasing, deep, flirty (but not explicit), or just a timepass opener. 
        It should sound like something someone would actually want to reply to, not robotic or generic. 
        Avoid quotation marks, numbers, explanations, or anything besides the single question text. 
        Return only the question text, nothing else.
        `;

        const result = await model.generateContent(prompt);

        const text = result.response.text().trim();

        return NextResponse.json({ message: text });
    } catch (error) {
        console.error("Error generating random question:", error);
        return NextResponse.json(
            { message: "Failed to generate question" },
            { status: 500 }
        );
    }
}
