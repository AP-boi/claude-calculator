import { NextResponse } from "next/server";
import { z } from "zod";
import { generateItinerary } from "@/lib/llm";
import jaipurCache from "@/data/cached-itineraries/jaipur.json";
import keralaCache from "@/data/cached-itineraries/kerala.json";
import varanasiCache from "@/data/cached-itineraries/varanasi.json";

export const maxDuration = 60; // 60s max execution for Vercel

const RequestSchema = z.object({
  destination: z.string().min(2).max(80),
  days: z.number().int().min(1).max(10),
  budget: z.enum(["budget", "mid-range", "luxury"]),
  travelers: z.enum(["solo", "couple", "family", "friends"]),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const validated = RequestSchema.parse(body);

    const normDest = validated.destination.trim().toLowerCase();

    try {
      // 45s AbortController timeout for LLM calls
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 45000);

      const itinerary = await generateItinerary(validated);
      clearTimeout(timeoutId);

      return NextResponse.json(itinerary);
    } catch (llmErr: unknown) {
      const errMessage = llmErr instanceof Error ? llmErr.message : String(llmErr);
      console.warn(`[API /plan] LLM generation failed or key absent: ${errMessage}. Attempting local cache fallback.`);

      // Check pre-cached itineraries fallback
      if (normDest.includes("jaipur")) {
        return NextResponse.json({ ...jaipurCache, source: "cached" });
      } else if (normDest.includes("kerala")) {
        return NextResponse.json({ ...keralaCache, source: "cached" });
      } else if (normDest.includes("varanasi") || normDest.includes("kashi") || normDest.includes("banaras")) {
        return NextResponse.json({ ...varanasiCache, source: "cached" });
      }

      // If non-cached destination and LLM failed, return friendly error payload
      if (errMessage === "NOT_INDIA") {
        return NextResponse.json(
          { error: "Please enter a valid destination in India (e.g. Jaipur, Kerala, Varanasi, Hampi, Goa, Ladakh)." },
          { status: 400 }
        );
      }

      return NextResponse.json(
        {
          error: "Unable to reach live AI service right now. Please select one of our curated sample destinations (Jaipur, Kerala, or Varanasi) to test offline mode.",
          fallbackAvailable: ["Jaipur", "Kerala", "Varanasi"],
        },
        { status: 502 }
      );
    }
  } catch (err: unknown) {
    const errMessage = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: errMessage || "Invalid request payload" }, { status: 400 });
  }
}

