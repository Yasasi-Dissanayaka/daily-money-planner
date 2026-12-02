
import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

const ai = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })
  : null;

export async function POST(request: Request) {
  try {
    const { message } = await request.json();

    if (!message || typeof message !== "string") {
      return NextResponse.json(
        { error: "Please enter a message." },
        { status: 400 }
      );
    }

    if (!ai) {
      return NextResponse.json(
        { error: "The AI service is not configured. Add GEMINI_API_KEY to .env.local." },
        { status: 503 }
      );
    }

    let response;
    let lastError: unknown;
    const models = ["gemini-3.8-flash", "gemini-3.5-flash"];

    for (const model of models) {
      try {
        response = await ai.models.generateContent({
          model,
          contents: message,
          config: {
            systemInstruction:
              "You are MoneyMate AI, a friendly personal money management assistant. Help users with budgeting, understanding expenses, savings goals and general financial education. Keep answers simple, helpful and clear. Never request passwords, bank credentials or sensitive financial information.",
          },
        });
        break;
      } catch (error) {
        lastError = error;
      }
    }

    if (!response) {
      throw lastError;
    }

    return NextResponse.json({
      reply: response.text || "Sorry, I couldn't generate a response.",
    });

  } catch (error) {
    console.error("Gemini chatbot error:", error);

    return NextResponse.json(
      { error: "Unable to process your message. Please try again." },
      { status: 500 }
    );
  }
}
